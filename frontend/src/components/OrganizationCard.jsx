function OrganizationCard({ organization }) {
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

        </div>
    );
}

export default OrganizationCard;