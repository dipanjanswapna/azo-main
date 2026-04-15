const prisma = require('../config/database');
const { success, failure } = require('../utils/responseHandler');
const { productSchema } = require('../utils/validators');

let productCache = null;
let cacheTime = 0;
const CACHE_TTL_MS = 30 * 1000;

function productInclude() {
  return {
    category: {
      include: {
        motherCategory: true,
      },
    },
    subCategory: true,
  };
}

function serializeProduct(product) {
  const currentPrice = product.discountPrice && product.discountPrice > 0
    ? product.discountPrice
    : product.price;
  const oldPrice = product.discountPrice && product.discountPrice > 0 ? product.price : null;
  const discountPercent = oldPrice && currentPrice < oldPrice
    ? Math.round(((oldPrice - currentPrice) / oldPrice) * 100)
    : 0;

  return {
    ...product,
    categoryName: product.category?.name || null,
    subCategoryName: product.subCategory?.name || null,
    motherCategoryName: product.category?.motherCategory?.name || null,
    motherCategorySlug: product.category?.motherCategory?.slug || null,
    categorySlug: product.category?.slug || null,
    subCategorySlug: product.subCategory?.slug || null,
    category: product.category?.name || null,
    subCategory: product.subCategory?.name || null,
    displayPrice: currentPrice,
    oldPrice,
    discountPercent,
  };
}

function generateSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    + '-' + Date.now();
}

async function getProducts(req, res) {
  try {
    const { category, brand, minPrice, maxPrice, search, outletId } = req.query;
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const includeInactive = req.query.includeInactive === 'true';

    const where = includeInactive ? {} : { isActive: true };
    if (category) {
      where.OR = [
        { categoryId: category },
        { category: { is: { slug: category } } },
        { category: { is: { name: { equals: category, mode: 'insensitive' } } } },
      ];
    }
    if (brand) where.brand = brand;
    if (outletId) where.outletId = outletId;
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }
    if (search) {
      const searchFilters = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
      ];
      if (where.OR) {
        where.AND = [{ OR: where.OR }, { OR: searchFilters }];
        delete where.OR;
      } else {
        where.OR = searchFilters;
      }
    }

    const skip = (page - 1) * limit;
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: productInclude(),
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    return success(res, {
      products: products.map(serializeProduct),
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('getProducts failed:', error);
    return failure(res, 'Error fetching products');
  }
}

async function getProductById(req, res) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: productInclude(),
    });
    if (!product) return failure(res, 'Product not found', 404);
    return success(res, serializeProduct(product));
  } catch (error) {
    console.error('getProductById failed:', error);
    return failure(res, 'Error fetching product');
  }
}

async function createProduct(req, res) {
  const { error, value } = productSchema.validate(req.body);
  if (error) return failure(res, error.details[0].message, 400);

  try {
    // determine uploader role
    let uploadedByRole = 'ADMIN';
    let outletId = null;

    if (req.dbUser) {
      uploadedByRole = req.dbUser.role;
      if (req.dbUser.role === 'OUTLET') {
        outletId = req.dbUser.id;
      }
    } else if (req.user?.role) {
      uploadedByRole = req.user.role;
    }

    const slug = value.slug || generateSlug(value.name);

    const product = await prisma.product.create({
      data: {
        ...value,
        slug,
        uploadedByRole,
        outletId,
      },
      include: productInclude(),
    });

    productCache = null;
    return success(res, serializeProduct(product), 'Product created successfully', 201);
  } catch (err) {
    console.error('createProduct failed:', err);
    if (err.code === 'P2002') {
      return failure(res, 'A product with this slug already exists. Try a different name.', 409);
    }
    return failure(res, 'Error creating product');
  }
}

async function updateProduct(req, res) {
  try {
    // Outlet users can only update their own products
    if (req.dbUser?.role === 'OUTLET') {
      const existing = await prisma.product.findUnique({ where: { id: req.params.id } });
      if (!existing) return failure(res, 'Product not found', 404);
      if (existing.outletId !== req.dbUser.id) {
        return failure(res, 'You can only edit your own products', 403);
      }
    }

    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: req.body,
      include: productInclude(),
    });
    productCache = null;
    return success(res, serializeProduct(product), 'Product updated successfully');
  } catch (error) {
    console.error('updateProduct failed:', error);
    return failure(res, 'Error updating product');
  }
}

async function deleteProduct(req, res) {
  try {
    // Outlet users can only delete their own products
    if (req.dbUser?.role === 'OUTLET') {
      const existing = await prisma.product.findUnique({ where: { id: req.params.id } });
      if (!existing) return failure(res, 'Product not found', 404);
      if (existing.outletId !== req.dbUser.id) {
        return failure(res, 'You can only delete your own products', 403);
      }
    }

    await prisma.product.delete({ where: { id: req.params.id } });
    productCache = null;
    return success(res, null, 'Product deleted successfully');
  } catch (error) {
    console.error('deleteProduct failed:', error);
    return failure(res, 'Error deleting product');
  }
}

async function getMyProducts(req, res) {
  try {
    let outletId;
    if (req.dbUser) {
      outletId = req.dbUser.id;
    } else {
      const user = await prisma.user.findUnique({ where: { firebaseUid: req.user.uid } });
      outletId = user?.id;
    }

    const products = await prisma.product.findMany({
      where: { outletId },
      include: productInclude(),
      orderBy: { createdAt: 'desc' },
    });

    return success(res, products.map(serializeProduct));
  } catch (error) {
    console.error('getMyProducts failed:', error);
    return failure(res, 'Error fetching your products');
  }
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getMyProducts,
};
