import React from "react";
import Counter from "./Counter";
import ListView from "./ListView";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Raiqa Health Assignment</h1>
      <section>
        <h2>Counter Example</h2>
        <Counter />
      </section>
      <section>
        <h2>List View Example</h2>
        <ListView />
      </section>
    </div>
  );
}

export default App;
