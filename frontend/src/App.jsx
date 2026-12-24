import { useState } from "react";
import EventCard from "./components/EventCard";
import "./App.css";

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

        </div>
    );
}

export default App;