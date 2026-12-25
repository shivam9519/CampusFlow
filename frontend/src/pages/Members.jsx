import { useState } from "react";

function Members() {

  // Initial members
  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Shivam",
      email: "shivam@example.com",
      role: "Admin",
      organization: "Prometeo"
    },
    {
      id: 2,
      name: "Rahul",
      email: "rahul@example.com",
      role: "Club Head",
      organization: "Robotics Club"
    },
    {
      id: 3,
      name: "Aman",
      email: "aman@example.com",
      role: "Member",
      organization: "Music Society"
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Member",
    organization: ""
  });

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Add member
  const handleSubmit = (e) => {
    e.preventDefault();

    const newMember = {
      id: Date.now(),
      ...formData
    };

    setMembers((previousMembers) => [
      ...previousMembers,
      newMember
    ]);

    setFormData({
      name: "",
      email: "",
      role: "Member",
      organization: ""
    });
  };

  // Delete member
  const deleteMember = (memberId) => {
    setMembers((previousMembers) =>
      previousMembers.filter(
        (member) => member.id !== memberId
      )
    );
  };

  // Search and filter members
  const filteredMembers = members.filter((member) => {

    const matchesSearch =
      member.name.toLowerCase().includes(search.toLowerCase()) ||
      member.email.toLowerCase().includes(search.toLowerCase()) ||
      member.organization.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" || member.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="members-page">

      {/* Heading */}
      <div className="members-heading">
        <h1>Members</h1>
        <p>Manage your campus community members.</p>
      </div>

      {/* Statistics */}
      <div className="member-stats">

        <div className="member-stat-card">
          <h2>{members.length}</h2>
          <p>Total Members</p>
        </div>

        <div className="member-stat-card">
          <h2>
            {members.filter((member) => member.role === "Admin").length}
          </h2>
          <p>Admins</p>
        </div>

        <div className="member-stat-card">
          <h2>
            {members.filter((member) => member.role === "Club Head").length}
          </h2>
          <p>Club Heads</p>
        </div>

      </div>

      {/* Add Member Form */}
      <form className="member-form" onSubmit={handleSubmit}>

        <h2>Add New Member</h2>

        <input
          type="text"
          name="name"
          placeholder="Member name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="Admin">Admin</option>
          <option value="Club Head">Club Head</option>
          <option value="Member">Member</option>
        </select>

        <input
          type="text"
          name="organization"
          placeholder="Organization"
          value={formData.organization}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Add Member
        </button>

      </form>

      {/* Search and Filter */}
      <div className="members-controls">

        <input
          type="text"
          placeholder="Search members..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="All">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Club Head">Club Head</option>
          <option value="Member">Member</option>
        </select>

      </div>

      {/* Members List */}
      <div className="members-container">

        {filteredMembers.length > 0 ? (

          filteredMembers.map((member) => (

            <div className="member-card" key={member.id}>

              <div className="member-avatar">
                {member.name.charAt(0).toUpperCase()}
              </div>

              <div className="member-info">
                <h3>{member.name}</h3>
                <p>{member.email}</p>
                <p>{member.organization}</p>
              </div>

              <span className="member-role">
                {member.role}
              </span>

              <button
                type="button"
                onClick={() => deleteMember(member.id)}
              >
                Delete
              </button>

            </div>

          ))

        ) : (

          <p>No members found.</p>

        )}

      </div>

    </div>
  );
}

export default Members;