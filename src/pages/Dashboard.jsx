import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f7f7f7"
    }}>
      <h2 style={{ color: "#2f8d46" }}>Dashboard</h2>
      <p>Welcome, {user?.email}</p>
      <button 
        style={{
          padding: "10px",
          marginTop: "20px",
          backgroundColor: "#2f8d46",
          color: "white",
          border: "none",
          borderRadius: "4px",
          fontWeight: "bold",
          cursor: "pointer"
        }}
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
