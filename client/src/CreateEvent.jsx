import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "./api/client";

async function uploadImageToServer(file) {
  const formData = new FormData();
  formData.append("image", file);

  try {
    const res = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    return data.imageUrl;
  } catch (err) {
    console.error("Upload error:", err);
    throw err;
  }
}

function CreateEvent({ user, onEventCreate }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Other",
    date: "",
    time: "",
    endTime: "",
    venue: "",
    maxParticipants: "",
    registrationFee: "Free",
    googleFormLink: "",
    registrationCloseDate: "",
    contactPhone: "",
    contactEmail: user?.email || "",
    tags: "",
    image: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const categories = [
    "Culture",
    "Tech",
    "Sport",
    "Workshop",
    "Academic",
    "Social",
    "Other",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !form.title ||
      !form.description ||
      !form.venue ||
      !form.date ||
      !form.time ||
      !form.category ||
      !form.googleFormLink
    ) {
      setError("Please fill all required fields.");
      return;
    }

    try {
      setSubmitting(true);
      let imageUrl = "";

      if (imageFile) {
        imageUrl = await uploadImageToServer(imageFile);
      }

      const eventObj = {
        ...form,
        image: imageUrl,
        createdBy: user?.name,
        createdById: user?.email,
      };

      onEventCreate(eventObj);
      setSuccess("Event created successfully!");
      setTimeout(() => {
        navigate("/my-events");
      }, 1500);
    } catch (err) {
      setError("Failed to create event. Please try again.");
      console.error("Create error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (user?.role !== "coordinator") {
    return (
      <div className="bg-[#222831] text-[#EEEEEE] min-h-screen p-8 text-center">
        <h2 className="text-2xl font-bold text-red-400">Access Denied</h2>
        <p className="mt-2">Only club coordinators can create events.</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-[#00ADB5] px-6 py-2 rounded-lg font-bold"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#222831] text-[#EEEEEE] min-h-screen p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="text-[#00ADB5] hover:underline mb-6 font-semibold"
        >
          ← Back to Home
        </button>

        <h1 className="text-3xl font-bold mb-6 text-[#00ADB5]">Create Event</h1>

        <form onSubmit={handleSubmit} className="bg-[#393E46] p-6 rounded-xl">
          {/* Title */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Event Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g., Tech Summit 2025"
              className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              required
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe your event in detail..."
              rows="4"
              className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              required
            />
          </div>

          {/* Venue */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Venue *</label>
            <input
              type="text"
              name="venue"
              value={form.venue}
              onChange={handleChange}
              placeholder="e.g., Auditorium, Lab 101"
              className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              required
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block mb-2 font-semibold">Date *</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
                required
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold">Start Time *</label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
                required
              />
            </div>
            <div>
              <label className="block mb-2 font-semibold">End Time</label>
              <input
                type="time"
                name="endTime"
                value={form.endTime}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              />
            </div>
          </div>

          {/* Category */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Category *</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              required
            >
              {categories.map((cat) => (
                <option value={cat} key={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Registration Fee */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Registration Fee</label>
            <input
              type="text"
              name="registrationFee"
              value={form.registrationFee}
              onChange={handleChange}
              placeholder="e.g., Free, ₹100, ₹500"
              className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
            />
          </div>

          {/* Max Participants */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">Max Participants</label>
            <input
              type="number"
              name="maxParticipants"
              value={form.maxParticipants}
              onChange={handleChange}
              placeholder="Leave empty for unlimited"
              className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
            />
          </div>

          {/* Event Image Upload (Optional) */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">
              Event Image (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-sm text-[#EEEEEE] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#00ADB5] file:text-[#222831] hover:file:bg-[#EEEEEE]"
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="mt-3 rounded-lg w-full max-h-64 object-cover"
              />
            )}
          </div>

          {/* Google Form Link */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">
              Google Form Link *
            </label>
            <input
              type="url"
              name="googleFormLink"
              value={form.googleFormLink}
              onChange={handleChange}
              placeholder="https://docs.google.com/forms/..."
              className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
              required
            />
          </div>

          {/* Registration Close Date */}
          <div className="mb-4">
            <label className="block mb-2 font-semibold">
              Registration Closes On
            </label>
            <input
              type="date"
              name="registrationCloseDate"
              value={form.registrationCloseDate}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-[#222831] text-[#EEEEEE] border border-[#00ADB5] focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
            />
          </div>

          {error && (
            <div className="text-red-400 mb-4 p-3 rounded bg-red-900 bg-opacity-30">
              {error}
            </div>
          )}
          {success && (
            <div className="text-green-400 mb-4 p-3 rounded bg-green-900 bg-opacity-30">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#00ADB5] hover:bg-[#EEEEEE] hover:text-[#222831] transition font-bold py-3 rounded-lg mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Creating..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateEvent;
