const express = require("express");
const {
  getHomeBanners,
  getHomeSections,
  createHomeBanner,
  updateHomeBanner,
  deleteHomeBanner,
  createHomeSection,
  updateHomeSection,
  deleteHomeSection,
} = require("../controllers/homeController");
const { verifyFirebaseToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/banners", getHomeBanners);
router.get("/sections", getHomeSections);
router.post("/banners", verifyFirebaseToken, isAdmin, createHomeBanner);
router.put("/banners/:id", verifyFirebaseToken, isAdmin, updateHomeBanner);
router.delete("/banners/:id", verifyFirebaseToken, isAdmin, deleteHomeBanner);
router.post("/sections", verifyFirebaseToken, isAdmin, createHomeSection);
router.put("/sections/:id", verifyFirebaseToken, isAdmin, updateHomeSection);
router.delete("/sections/:id", verifyFirebaseToken, isAdmin, deleteHomeSection);

module.exports = router;
