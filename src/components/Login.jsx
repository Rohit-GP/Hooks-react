import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { dispatch } = useContext(AuthContext);

  const handleLogin = () => {
    dispatch({
      type: "LOGIN",
      payload: "Yoga"
    });
  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}

export default Login;