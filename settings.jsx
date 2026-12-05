import React, { useEffect, useState } from "react";

function Settings() {
  const [settings, setSettings] = useState({
    displayName: "",
    email: "",
    notifications: true,
    compactMode: false,
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("portfolioSettings");

      if (saved) {
        setSettings((previous) => ({
          ...previous,
          ...JSON.parse(saved),
        }));
      }

      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (user) {
        setSettings((previous) => ({
          ...previous,
          displayName: previous.displayName || user.name || "",
          email: previous.email || user.email || "",
        }));
      }
    } catch {
      // Keep default settings if stored data is invalid.
    }
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    localStorage.setItem("portfolioSettings", JSON.stringify(settings));

    setMessage("Settings saved successfully!");

    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <main className="settings-page">
      <header className="settings-header">
        <span className="settings-eyebrow">PERSONALIZE YOUR EXPERIENCE</span>
        <h1>
          Account <span>Settings</span>
        </h1>
        <p>Manage your profile and application preferences.</p>
      </header>

      {message && <div className="settings-success">{message}</div>}

      <form className="settings-card" onSubmit={handleSave}>
        <section className="settings-section">
          <h2>Profile Information</h2>
          <p>Update the information displayed in your account.</p>

          <label htmlFor="displayName">Display Name</label>
          <input
            id="displayName"
            name="displayName"
            value={settings.displayName}
            onChange={handleChange}
            placeholder="Your name"
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={settings.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </section>

        <section className="settings-section">
          <h2>Preferences</h2>

          <label className="settings-toggle">
            <span>
              <strong>Email Notifications</strong>
              <small>Save your preference for notifications.</small>
            </span>

            <input
              type="checkbox"
              name="notifications"
              checked={settings.notifications}
              onChange={handleChange}
            />
          </label>

          <label className="settings-toggle">
            <span>
              <strong>Compact Layout</strong>
              <small>Save your preference for a compact interface.</small>
            </span>

            <input
              type="checkbox"
              name="compactMode"
              checked={settings.compactMode}
              onChange={handleChange}
            />
          </label>
        </section>

        <button className="settings-save-btn" type="submit">
          Save Settings
        </button>
      </form>

      <p className="settings-note">
        Settings are currently stored in this browser. They are not synced to a
        server.
      </p>
    </main>
  );
}

export default Settings;