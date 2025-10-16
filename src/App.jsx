import React from "react";
import "./App.css";

function Welcome({ name }) {
  return <h2>Welcome, {name}!</h2>;
}

function App() {
  return (
    <div className="wrapper">
      <Welcome name="Deepak" />
      <Welcome name="Anita" />
      <Welcome name="Rahul" />
    </div>
  );
}

export default App;
