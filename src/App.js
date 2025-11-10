import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [user, setUser] = useState(null); // null = not logged in

  return (
    <div className="App">
      {!user ? (
        <div>
          <h1>Welcome to Todo App</h1>
          <Register />
          <hr />
          <Login setUser={setUser} />
        </div>
      ) : (
        <Dashboard user={user} />
      )}
    </div>
  );
}

export default App;