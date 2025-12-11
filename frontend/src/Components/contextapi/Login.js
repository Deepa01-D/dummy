import React, { useContext } from "react";
import { UserContext } from "./UserContext";

const Login = () => {
  const name = useContext(UserContext);

  return (
    <div>
      <h2>Login Page</h2>
      <p>Hello, {name}! Please log in.</p>
    </div>
  );
};

export default Login;
