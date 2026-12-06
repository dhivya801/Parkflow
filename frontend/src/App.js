import { useState } from "react";
import "./App.css";
import Login from "./Login";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import Dashboard from "./Dashboard";
import ParkingSlots from "./ParkingSlots";
import Vehicles from "./Vehicles";

function App() {
  const [page, setPage] = useState("Dashboard");
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("parkflow_admin") === "true"
  );

  const handleLogout = () => {
    localStorage.removeItem("parkflow_admin");
    setLoggedIn(false);
    setPage("Dashboard");
  };

  // show the login page until the admin signs in
  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="app">
      <Sidebar page={page} setPage={setPage} onLogout={handleLogout} />

      <div className="main">
        <Header page={page} />

        <main className="content">
          {page === "Dashboard" && <Dashboard />}
          {page === "Parking Slots" && <ParkingSlots />}
          {page === "Vehicles" && <Vehicles />}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;