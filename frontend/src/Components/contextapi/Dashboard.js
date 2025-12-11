import React, { useContext } from "react";
import { UserContext } from "./UserContext";

const Dashboard = () => {
  const name = useContext(UserContext);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome to your dashboard, {name}!</p>
    </div>
  );
};

export default Dashboard;
