import express from "express";
import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  toggleRegistration,
} from "../controllers/eventController.js";

const router = express.Router();

router.get("/", getEvents);
router.get("/:id", getEventById);
router.post("/", createEvent);
router.put("/:id", updateEvent);
router.post("/:id/register", toggleRegistration);

export default router;
