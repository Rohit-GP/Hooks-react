import React, { useContext } from "react";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {

  return (
    <AuthProvider>
      <Navbar />
      <Login/>
      <Dashboard />
    </AuthProvider>
  );
}

export default App;