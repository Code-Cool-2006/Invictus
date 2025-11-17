import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import Login from "./Login";
import Dashboard from "./Dashboard";
import AdminDashboard from "./AdminDashboard";
import VolunteerDashboard from "./VolunteerDashboard";
import DonorDashboard from "./DonorDashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return user ? (
    userRole === "Admin" ? (
      <AdminDashboard user={user} />
    ) : userRole === "Volunteer" ? (
      <VolunteerDashboard user={user} />
    ) : userRole === "Donors" ? (
      <DonorDashboard user={user} />
    ) : (
      <Dashboard user={user} userRole={userRole} />
    )
  ) : (
    <Login setUserRole={setUserRole} />
  );
}

export default App;
