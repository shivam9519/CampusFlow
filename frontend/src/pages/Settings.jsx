import { useState } from "react";

function Settings() {

  // Load saved profile or use default data
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem("campusflow-profile");

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: "Shivam",
          email: "shivam@example.com",
          role: "Student"
        };
  });

  // Preferences
  const [preferences, setPreferences] = useState(() => {
    const savedPreferences = localStorage.getItem(
      "campusflow-preferences"
    );

    return savedPreferences
      ? JSON.parse(savedPreferences)
      : {
          emailNotifications: true,
          eventUpdates: true,
          taskReminders: false
        };
  });

  const [message, setMessage] = useState("");

  // Handle profile changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value
    }));
  };

  // Save profile
  const handleProfileSave = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "campusflow-profile",
      JSON.stringify(profile)
    );

    setMessage("Profile updated successfully!");
  };

  // Handle preference changes
  const handlePreferenceChange = (e) => {
    const { name, checked } = e.target;

    setPreferences((previousPreferences) => ({
      ...previousPreferences,
      [name]: checked
    }));
  };

  // Save preferences
  const handlePreferenceSave = () => {
    localStorage.setItem(
      "campusflow-preferences",
      JSON.stringify(preferences)
    );

    setMessage("Preferences saved successfully!");
  };

  return (
    <div className="settings-page">

      {/* Heading */}
      <div className="settings-heading">
        <h1>Settings</h1>
        <p>Manage your profile and application preferences.</p>
      </div>

      {message && (
        <div className="settings-message">
          {message}
        </div>
      )}

      {/* PROFILE SETTINGS */}
      <section className="settings-card">

        <h2>Profile Settings</h2>
        <p>Update your personal information.</p>

        <form onSubmit={handleProfileSave}>

          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleProfileChange}
            required
          />

          <label>Email Address</label>

          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleProfileChange}
            required
          />

          <label>Role</label>

          <input
            type="text"
            name="role"
            value={profile.role}
            onChange={handleProfileChange}
            required
          />

          <button type="submit">
            Save Profile
          </button>

        </form>

      </section>

      {/* PREFERENCES */}
      <section className="settings-card">

        <h2>Preferences</h2>
        <p>Control how CampusFlow communicates with you.</p>

        <div className="preference-item">

          <div>
            <h4>Email Notifications</h4>
            <p>Receive notifications through email.</p>
          </div>

          <input
            type="checkbox"
            name="emailNotifications"
            checked={preferences.emailNotifications}
            onChange={handlePreferenceChange}
          />

        </div>

        <div className="preference-item">

          <div>
            <h4>Event Updates</h4>
            <p>Receive updates about campus events.</p>
          </div>

          <input
            type="checkbox"
            name="eventUpdates"
            checked={preferences.eventUpdates}
            onChange={handlePreferenceChange}
          />

        </div>

        <div className="preference-item">

          <div>
            <h4>Task Reminders</h4>
            <p>Receive reminders about pending tasks.</p>
          </div>

          <input
            type="checkbox"
            name="taskReminders"
            checked={preferences.taskReminders}
            onChange={handlePreferenceChange}
          />

        </div>

        <button
          type="button"
          onClick={handlePreferenceSave}
        >
          Save Preferences
        </button>

      </section>

      {/* ACCOUNT INFORMATION */}
      <section className="settings-card">

        <h2>Account Information</h2>

        <div className="account-info">
          <p>
            <strong>Application:</strong> CampusFlow
          </p>

          <p>
            <strong>Account Type:</strong> Demo Account
          </p>

          <p>
            <strong>Storage:</strong> Browser Local Storage
          </p>
        </div>

      </section>

    </div>
  );
}

export default Settings;