import React from "react";
import Dashboard from "./Dashboard";

const Login = ({ name }) => {
  return (
    <div>
      <h2>Login Page</h2>
      <Dashboard name={name} />
    </div>
  );
};

export default Login;
