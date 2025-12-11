import React, { useContext } from "react";
import { UserContext } from "./UserContext";

const Home = () => {
  const name = useContext(UserContext);

  return (
    <div>
      <h2>Home Page</h2>
      <p>Welcome, {name}!</p>
    </div>
  );
};

export default Home;
