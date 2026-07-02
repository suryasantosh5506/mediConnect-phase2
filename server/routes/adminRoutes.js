const express = require("express");

const {
  getPendingDoctors,
  getAllUsers,
  getDashboard,
} = require("./../controllers/adminController");

const authMiddleware = require("./../middleware/authMiddleware");
const adminMiddleware = require("./../middleware/adminMiddleware");

const router = express.Router();

router.get("/dashboard", authMiddleware, adminMiddleware, getDashboard);

router.get(
  "/doctors/pending",
  authMiddleware,
  adminMiddleware,
  getPendingDoctors,
);

router.get("/users", authMiddleware, adminMiddleware, getAllUsers);

module.exports = router;
