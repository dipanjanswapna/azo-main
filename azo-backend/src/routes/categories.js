const express = require("express");
const {
  createMotherCategory,
  getMotherCategories,
  createCategory,
  getCategories,
  createSubCategory,
  updateMotherCategory,
  updateCategory,
  updateSubCategory,
  deleteAnyCategory,
} = require("../controllers/categoryController");
const { verifyFirebaseToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

// Public routes - get full nested category tree
router.get("/mother", getMotherCategories);
router.get("/main", getCategories);

// Admin only routes for managing hierarchy
router.post("/mother", verifyFirebaseToken, isAdmin, createMotherCategory);
router.post("/main", verifyFirebaseToken, isAdmin, createCategory);
router.post("/sub", verifyFirebaseToken, isAdmin, createSubCategory);
router.put("/mother/:id", verifyFirebaseToken, isAdmin, updateMotherCategory);
router.put("/main/:id", verifyFirebaseToken, isAdmin, updateCategory);
router.put("/sub/:id", verifyFirebaseToken, isAdmin, updateSubCategory);

router.delete("/:type/:id", verifyFirebaseToken, isAdmin, deleteAnyCategory);

module.exports = router;
