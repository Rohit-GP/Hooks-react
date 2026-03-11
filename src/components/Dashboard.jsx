import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { state, dispatch } = useContext(AuthContext);

  if (!state.isLoggedIn) return null;

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;