import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import EventBox from "./components/EventBox";

function MyEvents({ user, events }) {
  const navigate = useNavigate();

  // Filter events created by this coordinator
  const myEvents = events.filter(
    (event) =>
      event.createdById === user?.email || event.createdBy === user?.name,
  );

  // Prevent non-coordinators from accessing
  if (user?.role !== "coordinator") {
    return (
      <div className="bg-[#222831] text-[#EEEEEE] min-h-screen p-8 text-center">
        <h2 className="text-2xl font-bold text-red-400">Access Denied</h2>
        <p className="mt-2">Only club coordinators can view this page.</p>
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
          <h1 className="text-3xl font-bold text-[#00ADB5]">Your Events</h1>
          <button
            onClick={() => navigate("/create-event")}
            className="bg-[#00ADB5] hover:bg-[#EEEEEE] hover:text-[#222831] text-[#222831] font-bold py-2 px-6 rounded-lg transition"
          >
            + Create New Event
          </button>
        </div>

        {myEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {myEvents.map((event) => (
              <div key={event._id || event.id}>
                <Link to={`/events/${event._id || event.id}`}>
                  <EventBox
                    image={event.image}
                    venue={event.venue}
                    date={new Date(event.date).toLocaleDateString()}
                    timing={`${event.time} ${event.endTime ? "- " + event.endTime : ""}`}
                    fee={event.registrationFee}
                  />
                </Link>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() =>
                      navigate(`/edit-event/${event._id || event.id}`)
                    }
                    className="flex-1 bg-[#00ADB5] hover:bg-[#EEEEEE] hover:text-[#222831] text-[#222831] font-bold py-2 rounded-lg transition text-sm"
                  >
                    Edit
                  </button>{" "}
                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this event?",
                        )
                      ) {
                        alert("Delete functionality coming soon!");
                      }
                    }}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-[#EEEEEE] font-bold py-2 rounded-lg transition text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#393E46] p-12 rounded-xl text-center">
            <p className="text-gray-400 mb-4">
              You haven't created any events yet.
            </p>
            <button
              onClick={() => navigate("/create-event")}
              className="bg-[#00ADB5] hover:bg-[#EEEEEE] hover:text-[#222831] text-[#222831] font-bold py-2 px-6 rounded-lg transition"
            >
              Create Your First Event
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyEvents;
