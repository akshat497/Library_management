import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>Dashboard</h2>
      </div>

      <nav>
        <ul className="menu">
          <Link to="/home">
          <li className="">
            <span>🏠</span>
            Home
          </li>
          </Link>

          <li>
            <Link to="/profile">
              <span>👤</span>
              Profile
            </Link>
          </li>
   <Link to="/books">
          <li>
            <span>📚</span>
            Books
          </li>
          </Link>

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
