import React, { useState } from "react";
import Layout from "../Layout";


export default function Profile() {
  const [user] = useState(
    JSON.parse(localStorage.getItem("user")) || {}
  );

  return (
    <Layout>
      <div className="profile-container">
        <div className="profile-card">
          <h2>User Profile</h2>

          <div className="profile-row">
            <span>ID</span>
            <span>{user.id}</span>
          </div>

          <div className="profile-row">
            <span>First Name</span>
            <span>{user.firstName}</span>
          </div>

          <div className="profile-row">
            <span>Last Name</span>
            <span>{user.lastName}</span>
          </div>

          <div className="profile-row">
            <span>Email</span>
            <span>{user.email}</span>
          </div>

          <div className="profile-row">
            <span>Phone</span>
            <span>{user.phone}</span>
          </div>

          <div className="profile-row">
            <span>Age</span>
            <span>{user.age}</span>
          </div>

          <div className="profile-row">
            <span>Gender</span>
            <span>{user.gender}</span>
          </div>

          <div className="profile-row">
            <span>Role</span>
            <span>{user.role}</span>
          </div>

          <div className="profile-row">
            <span>City</span>
            <span>{user.city}</span>
          </div>

          <div className="profile-row">
            <span>State</span>
            <span>{user.state}</span>
          </div>

          <div className="profile-row">
            <span>Country</span>
            <span>{user.country}</span>
          </div>

          <div className="profile-row">
            <span>Status</span>
            <span>{user.isActive ? "🟢 Active" : "🔴 Inactive"}</span>
          </div>
        </div>
      </div>
    </Layout>
  );
}
