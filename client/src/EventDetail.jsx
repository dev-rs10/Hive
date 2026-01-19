import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_BASE } from "./api/client";

function EventDetail({ events, user, isRegistered, onRegister, onUnregister }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find event from props first (faster), or fetch if missing
  const [event, setEvent] = useState(
    events.find((e) => e._id === id || e.id === id) || null,
  );

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await fetch(`${API_BASE}/events/${id}`);
        const data = await res.json();
        if (res.ok) {
          setEvent(data);
        } else {
          console.error("Failed to fetch event:", data);
        }
      } catch (err) {
        console.error("Failed to fetch event:", err);
      }
    }

    if (!event) {
      fetchEvent();
    }
  }, [id, event]);

  if (!event) {
    return (
      <div className="bg-[#222831] text-[#EEEEEE] min-h-screen p-8 text-center">
        <h2 className="text-3xl font-bold text-red-400">Event Not Found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-[#00ADB5] px-6 py-2 rounded-lg font-bold"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  const now = new Date();
  const registrationCloseDate = event.registrationCloseDate
    ? new Date(event.registrationCloseDate)
    : null;
  const registrationClosed =
    registrationCloseDate && registrationCloseDate < now;

  const eventDate = new Date(event.date);
  const isPast = eventDate < now;

  // Check registration using _id
  const userIsRegistered = isRegistered && isRegistered(event._id || event.id);

  const handleMarkRegistered = () => {
    if (onRegister) {
      onRegister(event._id || event.id);
    }
  };

  const handleUnregister = () => {
    if (onUnregister) {
      onUnregister(event._id || event.id);
    }
  };

  return (
    <div className="bg-[#222831] text-[#EEEEEE] min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="text-[#00ADB5] hover:underline mb-6 font-semibold"
        >
          ← Back to Events
        </button>

        {/* Event Image */}
        {event.image && (
          <div className="mb-6 rounded-xl overflow-hidden">
            <img
              src={event.image}
              alt={event.title}
              className="w-full aspect-video object-cover"
            />
          </div>
        )}

        {/* Event Title and Status */}
        <h1 className="text-4xl font-black mb-2 text-[#00ADB5]">
          {event.title}
        </h1>
        <div className="flex gap-2 mb-4">
          <span className="bg-[#00ADB5] text-[#222831] px-4 py-1 rounded-full text-sm font-bold">
            {event.category}
          </span>
          {isPast && (
            <span className="bg-red-600 text-[#EEEEEE] px-4 py-1 rounded-full text-sm font-bold">
              Past Event
            </span>
          )}
          {userIsRegistered && (
            <span className="bg-green-600 text-[#EEEEEE] px-4 py-1 rounded-full text-sm font-bold">
              ✓ You're Registered
            </span>
          )}
        </div>

        {/* Event Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Left Column */}
          <div className="bg-[#393E46] p-6 rounded-xl">
            <h3 className="text-xl font-bold text-[#00ADB5] mb-4">Details</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-400">Date & Time</p>
                <p className="font-semibold">
                  {new Date(event.date).toLocaleDateString()} at {event.time}
                  {event.endTime && ` - ${event.endTime}`}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Venue</p>
                <p className="font-semibold">{event.venue}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Registration Fee</p>
                <p className="font-semibold text-[#00ADB5]">
                  {event.registrationFee}
                </p>
              </div>
              {event.maxParticipants && (
                <div>
                  <p className="text-sm text-gray-400">Max Participants</p>
                  <p className="font-semibold">{event.maxParticipants}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-400">Organized By</p>
                <p className="font-semibold">{event.createdBy}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Registration */}
          <div className="bg-[#393E46] p-6 rounded-xl">
            <h3 className="text-xl font-bold text-[#00ADB5] mb-4">
              Registration
            </h3>
            {registrationClosed ? (
              <div className="text-center py-8">
                <p className="text-gray-400 mb-2">Registrations have closed</p>
                <button
                  disabled
                  className="w-full bg-gray-600 text-[#EEEEEE] font-bold py-3 rounded-lg cursor-not-allowed"
                >
                  Registrations Closed
                </button>
              </div>
            ) : (
              <div>
                <p className="text-gray-400 text-sm mb-4">
                  Click below to register for this event
                </p>
                <a
                  href={event.googleFormLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#00ADB5] hover:bg-[#EEEEEE] hover:text-[#222831] text-[#222831] font-bold py-3 rounded-lg text-center transition mb-3"
                >
                  Register on Google Form
                </a>
                {event.registrationCloseDate && (
                  <p className="text-xs text-gray-400 text-center">
                    Closes on{" "}
                    {new Date(event.registrationCloseDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="bg-[#393E46] p-6 rounded-xl mb-8">
          <h3 className="text-xl font-bold text-[#00ADB5] mb-4">About</h3>
          <p className="leading-relaxed text-gray-300">{event.description}</p>
        </div>

        {/* Mark as Registered / Unregister Button (for students) */}
        {user?.role === "student" && !isPast && (
          <div className="bg-[#393E46] p-6 rounded-xl">
            {userIsRegistered ? (
              <>
                <button
                  onClick={handleUnregister}
                  className="w-full bg-red-600 hover:bg-red-700 text-[#EEEEEE] font-bold py-3 rounded-lg transition"
                >
                  Unregister
                </button>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  You will stop receiving notifications for this event.
                </p>
              </>
            ) : (
              <>
                <button
                  onClick={handleMarkRegistered}
                  className="w-full bg-green-500 hover:bg-green-600 text-[#EEEEEE] font-bold py-3 rounded-lg transition"
                >
                  Mark Me as Registered
                </button>
                <p className="text-xs text-gray-400 mt-2 text-center">
                  Click to mark yourself registered and get email updates.
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default EventDetail;
