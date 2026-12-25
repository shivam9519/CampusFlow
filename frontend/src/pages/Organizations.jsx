import OrganizationCard from "../components/OrganizationCard";

function Organizations({
  organizations,
  formData,
  handleChange,
  handleSubmit,
  deleteOrganization
}) {
  return (
    <div className="organizations-page">

      <div className="page-header">
        <div>
          <p className="page-subtitle">CAMPUS COMMUNITY</p>
          <h2>Organizations</h2>
          <p className="page-description">
            Discover and manage the communities that make campus life better.
          </p>
        </div>
      </div>

      <div className="organization-form-card">
        <h3>Create an Organization</h3>
        <p className="form-description">
          Add a new club, society, or campus community.
        </p>

        <form className="organization-form" onSubmit={handleSubmit}>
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

          <div className="form-bottom">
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

            <button type="submit">+ Create Organization</button>
          </div>
        </form>
      </div>

      <div className="organization-list-header">
        <h3>Your Organizations</h3>
        <span>{organizations.length} organizations</span>
      </div>

      <div className="organizations-container">
        {organizations.map((organization) => (
          <OrganizationCard
            key={organization.id}
            organization={organization}
            onDelete={deleteOrganization}
          />
        ))}
      </div>

    </div>
  );
}

export default Organizations;