function OrganizationCard({ organization, onDelete }) {
    return (
        <div className="organization-card">

            <h2>{organization.name}</h2>

            <p>{organization.description}</p>

            <p>
                Category: {organization.category}
            </p>

            <p>
                Members: {organization.members}
            </p>
            <button onClick={() => onDelete(organization.id)}>
                Delete Organization
            </button>

        </div>
    );
}

export default OrganizationCard;