import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [activeTab, setActiveTab] = useState("users");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch users (placeholder — no auth system yet)
      const usersResponse = await fetch("/api/auth/users");
      const usersData = await usersResponse.json();
      if (usersData.success) {
        setUsers(usersData.users);
      }

      // Fetch donations from MySQL via /api/donations
      const donationsResponse = await fetch("/api/donations");
      const donationsData = await donationsResponse.json();
      if (donationsData.success) {
        setDonations(donationsData.data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setUsers([]);
      setDonations([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-page" style={{ padding: "50px", textAlign: "center" }}>
        <h2>Loading data...</h2>
      </div>
    );
  }

  return (
    <div className="admin-page" style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1>Admin Dashboard - Intentional Research Action Foundation (IRAF)</h1>
        <Link to="/" style={{ padding: "10px 20px", background: "#007bff", color: "white", textDecoration: "none", borderRadius: "5px" }}>
          ← Back to Home
        </Link>
      </div>

      {/* MySQL Status Notice */}
      <div style={{ padding: "15px", background: "#d4edda", border: "1px solid #28a745", borderRadius: "5px", marginBottom: "20px" }}>
        <p style={{ margin: 0, color: "#155724" }}>
          <strong>Database:</strong> Connected to MySQL (XAMPP). Donations are saved in the <code>donations</code> table.
          Users section will populate once an authentication system is added.
        </p>
      </div>

      {/* Tab Buttons */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button
          onClick={() => setActiveTab("users")}
          style={{
            padding: "15px 30px",
            fontSize: "16px",
            background: activeTab === "users" ? "#007bff" : "#f0f0f0",
            color: activeTab === "users" ? "white" : "black",
            border: "1px solid #ddd",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          👥 Users ({users.length})
        </button>
        <button
          onClick={() => setActiveTab("donations")}
          style={{
            padding: "15px 30px",
            fontSize: "16px",
            background: activeTab === "donations" ? "#28a745" : "#f0f0f0",
            color: activeTab === "donations" ? "white" : "black",
            border: "1px solid #ddd",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          💝 Donations ({donations.length})
        </button>
      </div>

      {/* Users Table */}
      {activeTab === "users" && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", background: "white", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <thead>
              <tr style={{ background: "#007bff", color: "white" }}>
                <th style={{ padding: "15px", textAlign: "left" }}>Name</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Email</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Login Method</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Created At</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Last Login</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: "20px", textAlign: "center" }}>No users found</td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id} style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={{ padding: "12px" }}>{user.name}</td>
                    <td style={{ padding: "12px" }}>{user.email}</td>
                    <td style={{ padding: "12px" }}>
                      <span style={{
                        padding: "4px 8px",
                        borderRadius: "4px",
                        background: user.loginMethod === 'google' ? '#4285f4' : 
                                   user.loginMethod === 'facebook' ? '#4267B2' : '#6c757d',
                        color: 'white',
                        fontSize: '12px'
                      }}>
                        {user.loginMethod}
                      </span>
                    </td>
                    <td style={{ padding: "12px" }}>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: "12px" }}>{new Date(user.lastLogin).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Donations Table */}
      {activeTab === "donations" && (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", background: "white", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
            <thead>
              <tr style={{ background: "#28a745", color: "white" }}>
                <th style={{ padding: "15px", textAlign: "left" }}>Receipt No</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Name</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Email</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Amount</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Project</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Payment Method</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Status</th>
                <th style={{ padding: "15px", textAlign: "left" }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {donations.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ padding: "20px", textAlign: "center" }}>No donations found</td>
                </tr>
              ) : (
                donations.map((donation) => (
                  <tr key={donation.id} style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={{ padding: "12px", fontFamily: "monospace" }}>{donation.receipt_number}</td>
                    <td style={{ padding: "12px" }}>{donation.name}</td>
                    <td style={{ padding: "12px" }}>{donation.email}</td>
                    <td style={{ padding: "12px", fontWeight: "bold", color: "#28a745" }}>
                      {donation.donation_amount} {donation.currency}
                    </td>
                    <td style={{ padding: "12px" }}>{donation.project}</td>
                    <td style={{ padding: "12px" }}>{donation.payment_method}</td>
                    <td style={{ padding: "12px" }}>
                      <span style={{
                        padding: "4px 8px",
                        borderRadius: "4px",
                        background: donation.status === 'Payment Received' ? '#28a745' : '#ffc107',
                        color: 'white',
                        fontSize: '12px'
                      }}>
                        {donation.status}
                      </span>
                    </td>
                    <td style={{ padding: "12px" }}>{new Date(donation.created_at).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Summary Stats */}
      <div style={{ marginTop: "30px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
        <div style={{ padding: "20px", background: "#e3f2fd", borderRadius: "10px", textAlign: "center" }}>
          <h3>👥 Total Users</h3>
          <p style={{ fontSize: "36px", fontWeight: "bold", margin: "10px 0" }}>{users.length}</p>
        </div>
        <div style={{ padding: "20px", background: "#e8f5e9", borderRadius: "10px", textAlign: "center" }}>
          <h3>💝 Total Donations</h3>
          <p style={{ fontSize: "36px", fontWeight: "bold", margin: "10px 0" }}>{donations.length}</p>
        </div>
        <div style={{ padding: "20px", background: "#fff3e0", borderRadius: "10px", textAlign: "center" }}>
          <h3>💰 Total Amount</h3>
          <p style={{ fontSize: "36px", fontWeight: "bold", margin: "10px 0" }}>
            {donations.reduce((sum, d) => sum + (parseFloat(d.donation_amount) || 0), 0).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Admin;
