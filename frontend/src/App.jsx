import { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Organizations from "./pages/Organizations";

import "./App.css";

function App() {
  const [events, setEvents] = useState([
    {
      id: 1,
      name: "Drone Cargo Challenge",
      description: "A drone competition with payload challenges.",
      participants: 56,
      capacity: 100
    },
    {
      id: 2,
      name: "Hackathon",
      description: "Build innovative solutions with your team.",
      participants: 83,
      capacity: 100
    },
    {
      id: 3,
      name: "Robotics Workshop",
      description: "Learn robotics and practical engineering.",
      participants: 30,
      capacity: 50
    }
  ]);

  const [organizations, setOrganizations] = useState([
    {
      id: 1,
      name: "Prometeo",
      description: "The annual technical festival of IIT Jodhpur.",
      category: "Technical Fest",
      members: 50
    },
    {
      id: 2,
      name: "Robotics Club",
      description: "A community for robotics enthusiasts.",
      category: "Technical",
      members: 35
    },
    {
      id: 3,
      name: "Music Society",
      description: "A place for music lovers.",
      category: "Cultural",
      members: 25
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: ""
  });

  // Delete organization
  const deleteOrganization = (organizationId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this organization?"
    );

    if (confirmDelete) {
      setOrganizations((previousOrganizations) =>
        previousOrganizations.filter(
          (organization) => organization.id !== organizationId
        )
      );
    }
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Create organization
  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrganization = {
      id: Date.now(),
      ...formData,
      members: 0
    };

    setOrganizations((previousOrganizations) => [
      ...previousOrganizations,
      newOrganization
    ]);

    setFormData({
      name: "",
      description: "",
      category: ""
    });
  };

  // Register for event
  const registerForEvent = (eventId) => {
    setEvents((previousEvents) =>
      previousEvents.map((event) => {
        if (
          event.id === eventId &&
          event.participants < event.capacity
        ) {
          return {
            ...event,
            participants: event.participants + 1
          };
        }

        return event;
      })
    );
  };

  // Cancel registration
  const cancelRegistration = (eventId) => {
    setEvents((previousEvents) =>
      previousEvents.map((event) => {
        if (event.id === eventId && event.participants > 0) {
          return {
            ...event,
            participants: event.participants - 1
          };
        }

        return event;
      })
    );
  };

  // Calculate total participants
  const totalParticipants = events.reduce(
    (total, event) => total + event.participants,
    0
  );

  return (
    <div className="app">

      <header>
        <h1>CampusFlow</h1>
        <p>Manage your campus events in one place.</p>
      </header>

      <nav>
        <Link to="/">Dashboard</Link>
        {" | "}
        <Link to="/events">Events</Link>
        {" | "}
        <Link to="/organizations">Organizations</Link>
      </nav>

      <Routes>

        <Route
          path="/"
          element={
            <Dashboard
              events={events}
              totalParticipants={totalParticipants}
              organizations={organizations}
            />
          }
        />

        <Route
          path="/events"
          element={
            <Events
              events={events}
              registerForEvent={registerForEvent}
              cancelRegistration={cancelRegistration}
            />
          }
        />

        <Route
          path="/organizations"
          element={
            <Organizations
              organizations={organizations}
              formData={formData}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              deleteOrganization={deleteOrganization}
            />
          }
        />

      </Routes>

    </div>
  );
}

export default App;