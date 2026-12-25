import { useState } from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import Members from "./pages/Members";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Organizations from "./pages/Organizations";
import Settings from "./pages/Settings";
import "./App.css";
import Tasks from "./pages/Tasks";

import Notifications from "./pages/Notifications";
import {
  LayoutDashboard,
  Building2,
  CalendarDays,
  ClipboardList,
  Users,
  Bell,
  Settings as SettingsIcon,
  Search
} from "lucide-react";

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
  <div className="app-layout">

    {/* SIDEBAR */}
    <aside className="sidebar">

      <div className="sidebar-brand">
        <div className="brand-icon">C</div>
        <h2>CampusFlow</h2>
      </div>

      <p className="menu-label">WORKSPACE</p>

     <nav className="sidebar-menu">

        <p className="menu-label">WORKSPACE</p>

        <NavLink to="/" end className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
        }>
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
        </NavLink>

        <NavLink to="/organizations" className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
        }>
            <Building2 size={19} />
            <span>Organizations</span>
        </NavLink>

        <NavLink to="/events" className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
        }>
            <CalendarDays size={19} />
            <span>Events</span>
        </NavLink>

       <NavLink
            to="/tasks"
            className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
            }
            >
            <ClipboardList size={19} />
            <span>Tasks</span>
        </NavLink>

       <NavLink
            to="/members"
            className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
            }
            >
            <Users size={19} />
            <span>Members</span>
        </NavLink>

         <NavLink
            to="/notifications"
            className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
            }
            >
            <Bell size={19} />
            <span>Notifications</span>
        </NavLink>

      <NavLink
            to="/settings"
            className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
            }
            >
         <SettingsIcon size={19} />
            <span>Settings</span>
            </NavLink>

    </nav>

      <div className="sidebar-bottom">
        <div className="profile-avatar">S</div>

        <div className="profile-info">
          <h4>Shivam</h4>
          <p>Student</p>
        </div>
      </div>

    </aside>


    {/* MAIN CONTENT */}
    <main className="main-area">

      {/* TOPBAR */}
      <header className="topbar">

        <div className="topbar-title">
          Campus Management
        </div>

        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search events, organizations..."
          />
        </div>

        <div className="topbar-right">
         <button className="notification-button" type="button">
            <Bell size={19} />
        </button>

          <div className="topbar-avatar">S</div>
        </div>

      </header>


      {/* PAGE CONTENT */}
      <div className="page-content">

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
                path="/tasks"
                element={<Tasks />}
            />
            <Route
                path="/members"
                element={<Members />}
            />
            <Route
                path="/settings"
                element={<Settings />}
            />
            <Route
                path="/notifications"
                element={<Notifications />}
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

    </main>

  </div>
);
}

export default App;