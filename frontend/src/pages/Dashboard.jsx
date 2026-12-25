import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard({ events, totalParticipants, organizations }) {

  const totalCapacity = events.reduce(
    (total, event) => total + event.capacity,
    0
  );

  const remainingSeats = totalCapacity - totalParticipants;

  const registrationData = events.map((event) => ({
    name: event.name.length > 16
      ? event.name.substring(0, 16) + "..."
      : event.name,
    participants: event.participants,
    capacity: event.capacity
  }));

  return (
    <div className="dashboard-page">

      {/* PAGE HEADING */}
      <div className="dashboard-heading">
        <div>
          <p className="page-subtitle">OVERVIEW</p>
          <h1>Welcome back, Shivam!</h1>
          <p>Here's what's happening across your campus.</p>
        </div>

        <div className="dashboard-date">
          CampusFlow Dashboard
        </div>
      </div>


      {/* STATISTICS */}
      <div className="dashboard-stats">

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon purple-icon">▣</div>
            <span className="stat-tag">Events</span>
          </div>
          <h2>{events.length}</h2>
          <p>Total Events</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon green-icon">♙</div>
            <span className="stat-tag">Registrations</span>
          </div>
          <h2>{totalParticipants.toLocaleString()}</h2>
          <p>Total Participants</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon orange-icon">▤</div>
            <span className="stat-tag">Capacity</span>
          </div>
          <h2>{remainingSeats.toLocaleString()}</h2>
          <p>Remaining Seats</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon pink-icon">♧</div>
            <span className="stat-tag">Community</span>
          </div>
          <h2>{organizations.length}</h2>
          <p>Organizations</p>
        </div>

      </div>


      {/* ANALYTICS SECTION */}
      <div className="dashboard-grid">

        {/* REGISTRATION CHART */}
        <section className="dashboard-panel analytics-panel">

          <div className="panel-heading">
            <div>
              <h3>Registrations Overview</h3>
              <p>Participant registrations across events</p>
            </div>
            <span className="panel-badge">By Event</span>
          </div>

          <div className="chart-container">

            {events.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={registrationData}
                  margin={{ top: 15, right: 10, left: -15, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#edf0f5"
                  />

                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#7b8195", fontSize: 12 }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#7b8195", fontSize: 12 }}
                  />

                  <Tooltip
                    cursor={{ fill: "#f5f3ff" }}
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #e8eaf0"
                    }}
                  />

                  <Bar
                    dataKey="participants"
                    fill="#6255e7"
                    radius={[6, 6, 0, 0]}
                    barSize={45}
                  />

                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p>No event data available.</p>
            )}

          </div>

        </section>


        {/* EVENT CAPACITY */}
        <section className="dashboard-panel">

          <div className="panel-heading">
            <div>
              <h3>Event Capacity</h3>
              <p>Registration progress</p>
            </div>
          </div>

          <div className="capacity-list">

            {events.map((event) => {

              const percentage = event.capacity > 0
                ? Math.min(
                    (event.participants / event.capacity) * 100,
                    100
                  )
                : 0;

              return (
                <div className="capacity-item" key={event.id}>

                  <div className="capacity-info">
                    <h4>{event.name}</h4>
                    <span>
                      {event.participants}/{event.capacity}
                    </span>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>

                  <p>{Math.round(percentage)}% capacity filled</p>

                </div>
              );
            })}

            {events.length === 0 && (
              <p>No events created yet.</p>
            )}

          </div>

        </section>


        {/* ORGANIZATIONS */}
        <section className="dashboard-panel organizations-panel">

          <div className="panel-heading">
            <div>
              <h3>Campus Organizations</h3>
              <p>Your campus communities</p>
            </div>
          </div>

          <div className="organization-list">

            {organizations.map((organization) => (
              <div className="organization-row" key={organization.id}>

                <div className="organization-avatar">
                  {organization.name.charAt(0).toUpperCase()}
                </div>

                <div className="organization-details">
                  <h4>{organization.name}</h4>
                  <p>{organization.category}</p>
                </div>

                <span className="organization-members">
                  {organization.members} members
                </span>

              </div>
            ))}

            {organizations.length === 0 && (
              <p>No organizations created yet.</p>
            )}

          </div>

        </section>

      </div>

    </div>
  );
}

export default Dashboard;