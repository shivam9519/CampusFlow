function EventCard({ event, onRegister, onCancel }) {
    const isFull = event.participants >= event.capacity;

    return (
        <div className="event-card">

            <h2>{event.name}</h2>

            <p>{event.description}</p>

            <p>
                Participants: {event.participants}/{event.capacity}
            </p>

            {isFull ? (
                <p className="full-message">Event Full!</p>
            ) : (
                <button onClick={onRegister}>
                    Register
                </button>
            )}

            <button
                onClick={onCancel}
                disabled={event.participants === 0}
            >
                Cancel Registration
            </button>

        </div>
    );
}

export default EventCard;