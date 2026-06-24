import React from "react";


export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>Dashboard</h2>
      </div>

      <nav>
        <ul className="menu">
          <li className="active">
            <span>🏠</span>
            Home
          </li>

          <li>
            <span>👤</span>
            Profile
          </li>

          <li>
            <span>📚</span>
            Courses
          </li>

          <li>
            <span>📊</span>
            Analytics
          </li>

          <li>
            <span>⚙️</span>
            Settings
          </li>

          <li>
            <span>❓</span>
            Help
          </li>
        </ul>
      </nav>

      <button className="logout">Logout</button>
    </aside>
  );
}