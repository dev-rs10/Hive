import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import EventBox from "./components/EventBox";

function RegisteredEvents({ user, registeredEvents }) {
  const navigate = useNavigate();

  // Prevent non-students from accessing
  if (user?.role !== "student") {
    return (
      <div className="bg-[#222831] text-[#EEEEEE] min-h-screen p-8 text-center">
        <h2 className="text-2xl font-bold text-red-400">Access Denied</h2>
        <p className="mt-2">Only students can view this page.</p>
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
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="text-[#00ADB5] hover:underline mb-6 font-semibold"
        >
          ← Back to Home
        </button>

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#00ADB5]">
            Your Registered Events
          </h1>
        </div>

        {registeredEvents && registeredEvents.length > 0 ? (
          <div>
            <p className="text-gray-400 mb-6">
              You have registered for {registeredEvents.length} event(s)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {registeredEvents.map((event) => (
                <Link
                  to={`/events/${event._id || event.id}`}
                  key={event._id || event.id}
                >
                  <EventBox
                    image={event.image}
                    venue={event.venue}
                    date={new Date(event.date).toLocaleDateString()}
                    timing={`${event.time} ${event.endTime ? "- " + event.endTime : ""}`}
                    fee={event.registrationFee}
                  />
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-[#393E46] p-12 rounded-xl text-center">
            <p className="text-gray-400 mb-4">
              You haven't registered for any events yet.
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-[#00ADB5] hover:bg-[#EEEEEE] hover:text-[#222831] text-[#222831] font-bold py-2 px-6 rounded-lg transition"
            >
              Browse Events
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default RegisteredEvents;
