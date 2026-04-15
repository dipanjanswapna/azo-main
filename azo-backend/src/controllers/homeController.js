const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// ─── Home Page CMS Endpoints ──────────────────────────────────────────

const getHomeBanners = async (req, res) => {
  try {
    const includeInactive = req.query.includeInactive === "true";
    const placement = req.query.placement;
    const banners = await prisma.homeBanner.findMany({
      where: {
        ...(includeInactive ? {} : { isActive: true }),
        ...(placement ? { placement } : {})
      },
      orderBy: { sortOrder: 'asc' }
    });
    res.status(200).json({ success: true, data: banners });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getHomeSections = async (req, res) => {
  try {
    const includeInactive = req.query.includeInactive === "true";
    const sections = await prisma.homeSection.findMany({
      where: includeInactive ? undefined : { isActive: true },
      orderBy: { sortOrder: 'asc' }
    });
    res.status(200).json({ success: true, data: sections });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createHomeBanner = async (req, res) => {
  try {
    const { title, subtitle, buttonText, buttonLink, imageUrl, mobileImage, placement, sortOrder, isActive } = req.body;
    if (!imageUrl) {
      return res.status(400).json({ success: false, message: "imageUrl is required" });
    }
    const banner = await prisma.homeBanner.create({
      data: {
        title,
        subtitle,
        buttonText,
        buttonLink,
        imageUrl,
        mobileImage,
        placement: placement || "home",
        sortOrder: Number(sortOrder) || 0,
        isActive: typeof isActive === "boolean" ? isActive : true,
      },
    });
    return res.status(201).json({ success: true, data: banner, message: "Banner created" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateHomeBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };
    if (payload.sortOrder !== undefined) payload.sortOrder = Number(payload.sortOrder) || 0;
    const banner = await prisma.homeBanner.update({
      where: { id },
      data: payload,
    });
    return res.status(200).json({ success: true, data: banner, message: "Banner updated" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteHomeBanner = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.homeBanner.delete({ where: { id } });
    return res.status(200).json({ success: true, message: "Banner deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const createHomeSection = async (req, res) => {
  try {
    const { sectionType, title, subtitle, imageUrl, linkUrl, data, sortOrder, isActive } = req.body;
    if (!sectionType || !title) {
      return res.status(400).json({ success: false, message: "sectionType and title are required" });
    }
    const section = await prisma.homeSection.create({
      data: {
        sectionType,
        title,
        subtitle,
        imageUrl,
        linkUrl,
        data: data ?? null,
        sortOrder: Number(sortOrder) || 0,
        isActive: typeof isActive === "boolean" ? isActive : true,
      },
    });
    return res.status(201).json({ success: true, data: section, message: "Section created" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateHomeSection = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };
    if (payload.sortOrder !== undefined) payload.sortOrder = Number(payload.sortOrder) || 0;
    const section = await prisma.homeSection.update({
      where: { id },
      data: payload,
    });
    return res.status(200).json({ success: true, data: section, message: "Section updated" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteHomeSection = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.homeSection.delete({ where: { id } });
    return res.status(200).json({ success: true, message: "Section deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getHomeBanners,
  getHomeSections,
  createHomeBanner,
  updateHomeBanner,
  deleteHomeBanner,
  createHomeSection,
  updateHomeSection,
  deleteHomeSection,
};
