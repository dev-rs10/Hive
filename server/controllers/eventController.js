import Event from "../models/Event.js";
import User from "../models/User.js";

// Get all events
export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.status(200).json({ success: true, events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single event
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event)
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create event
export const createEvent = async (req, res) => {
  try {
    const newEvent = new Event(req.body);
    const savedEvent = await newEvent.save();
    res.status(201).json({ success: true, event: savedEvent });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update event
export const updateEvent = async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );
    if (!updatedEvent)
      return res
        .status(404)
        .json({ success: false, message: "Event not found" });
    res.status(200).json({ success: true, event: updatedEvent });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Register/Unregister user for event
export const toggleRegistration = async (req, res) => {
  try {
    const { userId } = req.body;
    const { id: eventId } = req.params;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const isRegistered = user.registeredEvents.includes(eventId);

    if (isRegistered) {
      user.registeredEvents = user.registeredEvents.filter(
        (id) => id.toString() !== eventId,
      );
      await user.save();
      return res
        .status(200)
        .json({
          success: true,
          message: "Unregistered",
          registeredEvents: user.registeredEvents,
        });
    } else {
      user.registeredEvents.push(eventId);
      await user.save();
      return res
        .status(200)
        .json({
          success: true,
          message: "Registered",
          registeredEvents: user.registeredEvents,
        });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
