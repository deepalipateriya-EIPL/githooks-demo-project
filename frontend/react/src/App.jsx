
import { useState } from "react";
import "./App.css";

function App() {
  const [status] = useState("Healthy");

  return (
    <div className="app">
      <h1>Git Hooks Demo Project</h1>

      <h2>React Frontend</h2>

      <p>
        Application Status: <strong>{status}</strong>
      </p>

      <p>React application is running successfully with native git hooks now !</p>
      <p>React application is running successfully !</p>
    </div>
  );
}

export default App;
// Native hook detection test
// Native Git hook build test
// Native hook multi-app build test
// Progress bar test
// Progress bar test
// Failure test
