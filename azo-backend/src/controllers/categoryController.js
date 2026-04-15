const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// ─── Mother Category ────────────────────────────────────────────────────────

exports.createMotherCategory = async (req, res) => {
  try {
    const { name, slug, image, bannerImage, description, icon, colorHex, isFeatured } = req.body;
    
    // Check if exists
    const existing = await prisma.motherCategory.findFirst({
      where: { OR: [{ name }, { slug }] }
    });
    if (existing) return res.status(400).json({ success: false, message: "Mother category name or slug already exists" });

    const mc = await prisma.motherCategory.create({
      data: { name, slug, image, bannerImage, description, icon, colorHex, isFeatured }
    });
    res.status(201).json({ success: true, data: mc });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMotherCategories = async (req, res) => {
  try {
    const categories = await prisma.motherCategory.findMany({
      orderBy: { sortOrder: 'asc' },
      include: {
        categories: {
          orderBy: { sortOrder: 'asc' },
          include: {
            subCategories: { orderBy: { sortOrder: 'asc' } }
          }
        }
      }
    });
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─── Regular Category ────────────────────────────────────────────────────────

exports.createCategory = async (req, res) => {
  try {
    const { name, slug, image, description, motherCategoryId } = req.body;
    
    const existing = await prisma.category.findFirst({ where: { slug } });
    if (existing) return res.status(400).json({ success: false, message: "Category slug already exists" });

    const c = await prisma.category.create({
      data: { name, slug, image, description, motherCategoryId }
    });
    res.status(201).json({ success: true, data: c });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { sortOrder: 'asc' },
      include: { subCategories: { orderBy: { sortOrder: 'asc' } } }
    });
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ─── Sub Category ────────────────────────────────────────────────────────────

exports.createSubCategory = async (req, res) => {
  try {
    const { name, slug, image, description, categoryId } = req.body;
    
    const existing = await prisma.subCategory.findFirst({ where: { slug } });
    if (existing) return res.status(400).json({ success: false, message: "SubCategory slug already exists" });

    const sc = await prisma.subCategory.create({
      data: { name, slug, image, description, categoryId }
    });
    res.status(201).json({ success: true, data: sc });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateMotherCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, image, bannerImage, description, icon, colorHex, isFeatured, isActive } = req.body;

    const existing = await prisma.motherCategory.findFirst({
      where: {
        id: { not: id },
        OR: [{ name }, { slug }],
      },
    });
    if (existing) {
      return res.status(400).json({ success: false, message: "Mother category name or slug already exists" });
    }

    const mc = await prisma.motherCategory.update({
      where: { id },
      data: { name, slug, image, bannerImage, description, icon, colorHex, isFeatured, isActive },
    });
    return res.status(200).json({ success: true, data: mc });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, image, description, motherCategoryId, isActive } = req.body;

    const existing = await prisma.category.findFirst({
      where: { id: { not: id }, slug },
    });
    if (existing) return res.status(400).json({ success: false, message: "Category slug already exists" });

    const c = await prisma.category.update({
      where: { id },
      data: { name, slug, image, description, motherCategoryId, isActive },
    });
    return res.status(200).json({ success: true, data: c });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateSubCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, image, description, categoryId, isActive } = req.body;

    const existing = await prisma.subCategory.findFirst({
      where: { id: { not: id }, slug },
    });
    if (existing) return res.status(400).json({ success: false, message: "SubCategory slug already exists" });

    const sc = await prisma.subCategory.update({
      where: { id },
      data: { name, slug, image, description, categoryId, isActive },
    });
    return res.status(200).json({ success: true, data: sc });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteAnyCategory = async (req, res) => {
  try {
    const { type, id } = req.params; // type: 'mother', 'main', 'sub'
    let deleted;
    if (type === 'mother') deleted = await prisma.motherCategory.delete({ where: { id } });
    else if (type === 'main') deleted = await prisma.category.delete({ where: { id } });
    else if (type === 'sub') deleted = await prisma.subCategory.delete({ where: { id } });
    else return res.status(400).json({ success: false, message: "Invalid type" });

    res.status(200).json({ success: true, message: "Deleted successfully", data: deleted });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
