"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();

  const [visitors, setVisitors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  /* 🔐 Protect admin route */
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    fetch("http://localhost:5000/api/visitors")
      .then((res) => res.json())
      .then((data) => {
        setVisitors(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [router]);

  /* 🚪 Logout */
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    router.replace("/admin/login");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this visitor?")) return;

    await fetch(`http://localhost:5000/api/visitors/${id}`, {
      method: "DELETE",
    });

    setVisitors((prev) => prev.filter((v) => v._id !== id));
  };

  const exportToCSV = () => {
    if (visitors.length === 0) {
      alert("No visitors to export");
      return;
    }

    const headers = [
      "First Name",
      "Last Name",
      "Designation",
      "Email",
      "Phone",
      "Company",
      "Address",
      "Host",
      "Visit Date",
      "Check-in Time",
      "Purpose",
      "Feedback",
    ];

    const rows = visitors.map((v) => [
      v.firstName,
      v.lastName,
      v.designation,
      v.email,
      `'${v.phone}`,
      v.companyName,
      v.address,
      v.host,
      v.visitDate,
      v.checkInTime,
      v.purposeOfVisit,
      v.feedback,
    ]);

    const csvContent =
      headers.join(",") +
      "\n" +
      rows.map((r) => r.map((v) => `"${v ?? ""}"`).join(",")).join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "visitors.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredVisitors = visitors.filter((v) => {
    const q = search.toLowerCase();
    return (
      v.firstName?.toLowerCase().includes(q) ||
      v.lastName?.toLowerCase().includes(q) ||
      v.email?.toLowerCase().includes(q) ||
      v.companyName?.toLowerCase().includes(q)
    );
  });

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.heading}>Admin Dashboard</h1>
            <p style={styles.subheading}>Registered Visitors</p>
          </div>

          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>

        <button onClick={exportToCSV} style={styles.exportBtn}>
          Export to CSV
        </button>

        <input
          type="text"
          placeholder="Search by name, email or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />

        {loading ? (
          <p>Loading visitors...</p>
        ) : filteredVisitors.length === 0 ? (
          <p>No matching visitors found.</p>
        ) : (
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Action</th>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Designation</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Phone</th>
                  <th style={styles.th}>Company</th>
                  <th style={styles.th}>Host</th>
                  <th style={styles.th}>Visit Date</th>
                  <th style={styles.th}>Check-in</th>
                  <th style={styles.th}>Purpose</th>
                </tr>
              </thead>
              <tbody>
                {filteredVisitors.map((v, index) => (
                  <tr
                    key={v._id}
                    style={{
                      backgroundColor:
                        index % 2 === 0 ? "#ffffff" : "#f9fafb",
                    }}
                  >
                    <td style={styles.td}>
                      <button
                        onClick={() => handleDelete(v._id)}
                        style={styles.deleteBtn}
                      >
                        Delete
                      </button>
                    </td>
                    <td style={styles.td}>
                      {v.firstName} {v.lastName}
                    </td>
                    <td style={styles.td}>{v.designation}</td>
                    <td style={styles.td}>{v.email}</td>
                    <td style={styles.td}>{v.phone}</td>
                    <td style={styles.td}>{v.companyName}</td>
                    <td style={styles.td}>{v.host}</td>
                    <td style={styles.td}>{v.visitDate}</td>
                    <td style={styles.td}>{v.checkInTime}</td>
                    <td style={styles.td}>{v.purposeOfVisit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    padding: "30px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  heading: {
    fontSize: "24px",
    marginBottom: "4px",
  },
  subheading: {
    fontSize: "14px",
    color: "#6b7280",
  },
  logoutBtn: {
    backgroundColor: "#374151",
    color: "#ffffff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "2px",
    cursor: "pointer",
    fontSize: "12px",
    width: "fit-content",
  },
  exportBtn: {
    backgroundColor: "#059669",
    color: "#ffffff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    marginBottom: "12px",
  },
  search: {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
  },
  th: {
    textAlign: "left",
    padding: "12px",
    backgroundColor: "#f1f5f9",
    borderBottom: "1px solid #e5e7eb",
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #e5e7eb",
  },
  deleteBtn: {
    backgroundColor: "#dc2626",
    color: "#ffffff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
  },
};
