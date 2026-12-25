function Dashboard({ events, totalParticipants, organizations }) {
  return (
    <div>
      <h2>Dashboard</h2>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Events</h3>
          <h2>{events.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Participants</h3>
          <h2>{totalParticipants}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Organizations</h3>
          <h2>{organizations.length}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;