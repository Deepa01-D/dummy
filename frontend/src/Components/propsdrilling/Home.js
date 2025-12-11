import React from "react";
import Login from "./Login";

const Home = ({ name }) => {
  return (
    <div>
      <h2>Home Page</h2>
      <Login name={name} />
    </div>
  );
};

export default Home;


