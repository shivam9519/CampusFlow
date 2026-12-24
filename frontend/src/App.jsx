import { useState } from "react";
import EventCard from "./components/EventCard";
import "./App.css";
import OrganizationCard from "./components/OrganizationCard";

function App() {

    // Our initial events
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

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();

        const newOrganization = {
            id: Date.now(),
            name: formData.name,
            description: formData.description,
            category: formData.category,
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

    // Register for an event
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

                if (
                    event.id === eventId &&
                    event.participants > 0
                ) {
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

            <section className="dashboard-stats">

                <div className="stat-card">
                    <h3>Total Events</h3>
                    <h2>{events.length}</h2>
                </div>

                <div className="stat-card">
                    <h3>Total Participants</h3>
                    <h2>{totalParticipants}</h2>
                </div>

            </section>

            <section className="events-section">

                <h2>Upcoming Events</h2>

                <div className="events-container">

                    {events.map((event) => (
                        <EventCard
                            key={event.id}
                            event={event}
                            onRegister={() =>
                                registerForEvent(event.id)
                            }
                            onCancel={() =>
                                cancelRegistration(event.id)
                            }
                        />
                    ))}

                </div>

            </section>
            <section className="organizations-section">

                <h2>Campus Organizations</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Organization Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Organization Description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Technical">Technical</option>
                        <option value="Cultural">Cultural</option>
                        <option value="Sports">Sports</option>
                        <option value="Other">Other</option>
                    </select>

                    <button type="submit">
                        Create Organization
                    </button>

                </form>

                <div className="organizations-container">

                    {organizations.map((organization) => (
                        <OrganizationCard
                            key={organization.id}
                            organization={organization}
                        />
                    ))}

                </div>

            </section>

        </div>
    );
}

export default App;