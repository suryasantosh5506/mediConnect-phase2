const express = require("express");

const {
  createAppointment,
  getMyAppointments,
  getAppointmentById,
  cancelAppointment,
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createAppointment);

router.get("/my", authMiddleware, getMyAppointments);

router.get("/:id", authMiddleware, getAppointmentById);

router.patch("/:id/cancel", authMiddleware, cancelAppointment);

module.exports = router;
