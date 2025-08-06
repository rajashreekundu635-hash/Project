import React from "react";
import Admin from "./components/Admin";
import Quiz from "./components/Quiz";



function App() {
  return (
    <div className="App">
      <h1 className="title">Simple Quiz App</h1>
      <Admin/>
      <Quiz />
    </div>
  );
}

export default App;
