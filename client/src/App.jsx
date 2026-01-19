import { useState } from "react";
import { Link } from "react-router-dom";
import AuthOverlay from "./components/AuthOverlay";
import AccountMenu from "./components/AccountMenu";
import EventBox from "./components/EventBox.jsx";
import accountIcon from "./assets/account.png";

const categories = [
  "All",
  "Culture",
  "Tech",
  "Sport",
  "Workshop",
  "Academic",
  "Social",
  "Other",
];

function App({ user, setUser, events = [] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAuthOverlay, setShowAuthOverlay] = useState(false);

  // Filter only ongoing and upcoming events
  const upcomingEvents = events.filter((event) => {
    const eventDate = new Date(event.date);
    return eventDate >= new Date();
  });

  const filteredEvents =
    selectedCategory === "All"
      ? upcomingEvents
      : upcomingEvents.filter((event) => event.category === selectedCategory);

  return (
    <div className="bg-[#222831] text-[#EEEEEE] min-h-screen">
      {/* Auth overlay */}
      {showAuthOverlay && (
        <AuthOverlay
          setUser={setUser}
          onClose={() => setShowAuthOverlay(false)}
        />
      )}

      {/* header section */}
      <header>
        <div className="h-top p-2 md:p-4 lg:p-6 flex items-center space-x-3 md:space-x-4 lg:space-x-6">
          <div className="logo w-1/5 md:w-1/6 lg:w-1/12">
            <img src="src/assets/logo.png" alt="logo" />
          </div>
          <div className="title hidden md:block md:text-3xl lg:block lg:text-4xl font-black">
            Hive
          </div>
          <div className="searchbar w-full">
            <input
              className="border-2 w-full p-2 md:p-3 rounded-r-full rounded-l-full text-xs md:text-md lg:text-2xl"
              type="text"
              placeholder="search"
            />
          </div>
          <div className="clg-logo w-1/6 md:w-1/8 lg:w-1/16">
            <img src="src/assets/bmsceclglogo.png" alt="BMSCE College Logo" />
          </div>
          {/* Account section */}
          <div className="account w-1/4 md:w-1/6 text-xs font-bold md:text-xl lg:text-2xl text-center lg:w-1/8 cursor-pointer relative">
            {!user ? (
              <div
                className="cursor-pointer hover:underline underline-offset-8"
                onClick={() => setShowAuthOverlay(true)}
              >
                Sign In
              </div>
            ) : (
              <div className="relative group flex justify-center items-center h-full">
                <img
                  src={accountIcon}
                  alt="account icon"
                  className="w-8 h-auto md:w-16 lg:w-24 rounded-full"
                />
                <div className="absolute top-full left-1/2 -translate-x-1/2 z-10 min-w-[150px] hidden group-hover:block">
                  <AccountMenu user={user} setUser={setUser} />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* main section */}
      <main className="h-auto">
        {/* Flagship Event Hero - 16:9 aspect ratio */}
        <div className="bg-[url('/src/assets/flagship-event.jpg')] aspect-video bg-cover rounded-xl m-2 md:mx-28 lg:mx-48"></div>

        <p className="font-black mt-2 lg:mt-8 px-4 md:px-4 lg:px-6 text-2xl md:text-4xl lg:text-6xl">
          Upcoming Events
        </p>

        {/* Category filter buttons below the heading */}
        <div className="categories p-4 md:p-4 lg:p-6 flex space-x-2 md:space-x-4 lg:space-x-6 font-bold text-xs md:text-lg lg:text-2xl overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              className={`cursor-pointer hover:underline underline-offset-8 whitespace-nowrap ${
                selectedCategory === category ? "underline text-[#00ADB5]" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <hr className="mx-4 md:mx-4 lg:mx-6" />

        {/* Upcoming Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="upcoming-events p-4 md:p-4 lg:p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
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
        ) : (
          <div className="p-8 text-center text-gray-400">
            <p className="text-lg">No upcoming events in this category</p>
          </div>
        )}
      </main>

      {/* footer section */}
      <footer>
        <div className="text-center text-xs md:text-lg lg:text-2xl">
          made with &lt;3
        </div>
      </footer>
    </div>
  );
}

export default App;
