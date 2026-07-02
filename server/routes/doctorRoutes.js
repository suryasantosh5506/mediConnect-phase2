const express = require("express");

const {
  applyDoctor,
  getDoctorDashboard,
  getAllDoctors,
  getDoctor,
  updateDoctor,
  approveDoctor,
  rejectDoctor,
  getMyAppointments,
  acceptAppointment,
  rejectAppointment,
  completeAppointment,
} = require("../controllers/doctorController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const doctorMiddleware = require("../middleware/doctorMiddleware");

const router = express.Router();

router.get("/", getAllDoctors);

router.post("/apply", authMiddleware, applyDoctor);

router.put("/profile", authMiddleware, updateDoctor);

router.patch("/:id/approve", authMiddleware, adminMiddleware, approveDoctor);
router.patch("/:id/reject", authMiddleware, adminMiddleware, rejectDoctor);

router.get(
  "/appointments",
  authMiddleware,
  doctorMiddleware,
  getMyAppointments,
);

router.get("/dashboard", authMiddleware, doctorMiddleware, getDoctorDashboard);

router.patch(
  "/appointments/:id/accept",
  authMiddleware,
  doctorMiddleware,
  acceptAppointment,
);

router.patch(
  "/appointments/:id/reject",
  authMiddleware,
  doctorMiddleware,
  rejectAppointment,
);

router.patch(
  "/appointments/:id/complete",
  authMiddleware,
  doctorMiddleware,
  completeAppointment,
);

router.get("/:id", getDoctor);

module.exports = router;
