import OrganizationCard from "../components/OrganizationCard";

function Organizations({
  organizations,
  formData,
  handleChange,
  handleSubmit,
  deleteOrganization
}) {
  return (
    <div>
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

        <button type="submit">Create Organization</button>
      </form>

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