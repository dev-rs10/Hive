import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import App from "./App";
import EventDetail from "./EventDetail";
import CreateEvent from "./CreateEvent";
import EditEvent from "./EditEvent";
import MyEvents from "./MyEvents";
import RegisteredEvents from "./RegisteredEvents";
import { API_BASE, getAuthHeaders } from "./api/client";

function Root() {
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);

  // 1. Load User from Local Storage on startup
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user from storage");
      }
    }
  }, []);

  // 2. Load events from backend
  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch(`${API_BASE}/events`);
        const data = await res.json();
        if (res.ok) {
          setEvents(data.events || []);
        }
      } catch (err) {
        console.error("Fetch events error:", err);
      }
    }
    fetchEvents();
  }, []);

  const handleEventCreate = async (newEventBody) => {
    try {
      const res = await fetch(`${API_BASE}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify(newEventBody),
      });
      const data = await res.json();
      if (res.ok) {
        setEvents((prev) => [data.event, ...prev]);
      }
    } catch (err) {
      console.error("Create event error:", err);
    }
  };

  const handleEventUpdate = async (updatedEventBody) => {
    try {
      const res = await fetch(
        `${API_BASE}/events/${updatedEventBody._id || updatedEventBody.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeaders(),
          },
          body: JSON.stringify(updatedEventBody),
        },
      );
      const data = await res.json();
      if (res.ok) {
        setEvents((prev) =>
          prev.map((ev) => (ev._id === data.event._id ? data.event : ev)),
        );
      }
    } catch (err) {
      console.error("Update event error:", err);
    }
  };

  const handleRegisterToggle = async (eventId) => {
    if (!user) return;
    try {
      const res = await fetch(`${API_BASE}/events/${eventId}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId: user._id }),
      });
      const data = await res.json();
      if (res.ok) {
        const updatedUser = {
          ...user,
          registeredEvents: data.registeredEvents,
        };
        setUser(updatedUser);
        // Update storage so registration persists on refresh
        localStorage.setItem("user", JSON.stringify(updatedUser));
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  const isRegistered = (eventId) => {
    if (!user || !user.registeredEvents) return false;
    return user.registeredEvents.includes(eventId);
  };

  const getStudentRegisteredEvents = () => {
    if (!user || !user.registeredEvents) return [];
    return events.filter((event) => user.registeredEvents.includes(event._id));
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<App events={events} user={user} setUser={setUser} />}
        />
        <Route
          path="/events/:id"
          element={
            <EventDetail
              events={events}
              user={user}
              isRegistered={isRegistered}
              onRegister={handleRegisterToggle}
              onUnregister={handleRegisterToggle}
            />
          }
        />
        <Route
          path="/create-event"
          element={
            <CreateEvent user={user} onEventCreate={handleEventCreate} />
          }
        />
        <Route
          path="/edit-event/:id"
          element={
            <EditEvent
              user={user}
              events={events}
              onEventUpdate={handleEventUpdate}
            />
          }
        />
        <Route
          path="/my-events"
          element={<MyEvents user={user} events={events} />}
        />
        <Route
          path="/registered-events"
          element={
            <RegisteredEvents
              user={user}
              registeredEvents={getStudentRegisteredEvents()}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default Root;
