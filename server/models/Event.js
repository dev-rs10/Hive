import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    venue: { type: String, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    endTime: { type: String },
    category: { type: String, required: true },
    registrationFee: { type: String, default: "Free" },
    maxParticipants: { type: Number },
    image: { type: String },
    googleFormLink: { type: String, required: true },
    registrationCloseDate: { type: Date },
    contactPhone: { type: String },
    contactEmail: { type: String },
    tags: { type: String },
    createdBy: { type: String },
    createdById: { type: String },
  },
  { timestamps: true },
);

const Event = mongoose.model("Event", eventSchema);
export default Event;
