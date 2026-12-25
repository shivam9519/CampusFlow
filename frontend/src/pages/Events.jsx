import EventCard from "../components/EventCard";

function Events({ events, registerForEvent, cancelRegistration }) {
  return (
    <div>
      <h2>Upcoming Events</h2>

      <div className="events-container">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onRegister={() => registerForEvent(event.id)}
            onCancel={() => cancelRegistration(event.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default Events;