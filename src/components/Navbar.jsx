import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { state } = useContext(AuthContext);

  return (
    <nav>
      {state.isLoggedIn ? (
        <h3>Welcome, {state.user.name}</h3>
      ) : (
        <h3>Please Login</h3>
      )}
    </nav>
  );
}

export default Navbar;