import { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "./firebase";
import "./App.css";

function Login({ setUserRole }) {
  const [selectedModule, setSelectedModule] = useState(null);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleModuleSelect = (module, login = true) => {
    setSelectedModule(module);
    setIsLogin(login);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      setUserRole(selectedModule);
      alert(`Successfully logged in as ${selectedModule}!`);
    } catch (error) {
      console.error("Login error:", error);
      alert(`Login failed: ${error.message}`);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters long!");
      return;
    }

    try {
      await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      alert(
        `Successfully registered as ${selectedModule}! Please login with your credentials.`
      );
      // Switch to login mode after successful registration
      setIsLogin(true);
      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error("Registration error:", error);
      alert(`Registration failed: ${error.message}`);
    }
  };

  const handleBack = () => {
    setSelectedModule(null);
    setIsLogin(true);
    setFormData({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  if (selectedModule) {
    return (
      <div className="login-container">
        <div className="login-form">
          <h2>
            {selectedModule} {isLogin ? "Login" : "Registration"}
          </h2>
          <form onSubmit={isLogin ? handleLogin : handleRegister}>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="username">Username:</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="password">Password:</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                minLength={isLogin ? undefined : 6}
              />
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password:</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
              </div>
            )}

            <button type="submit" className="login-btn">
              {isLogin ? "Login" : "Register"}
            </button>
          </form>

          <div className="form-toggle">
            <p>
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="toggle-btn"
              >
                {isLogin ? "Register here" : "Login here"}
              </button>
            </p>
          </div>

          <button onClick={handleBack} className="back-btn">
            Back to Modules
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <h1>Welcome to Invictus</h1>
      <p>Please select your module:</p>
      <div className="modules">
        <div className="module-group">
          <button
            onClick={() => handleModuleSelect("Admin")}
            className="module-btn admin"
          >
            Admin Login
          </button>
          <button
            onClick={() => handleModuleSelect("Admin", false)}
            className="register-link"
          >
            Register as Admin
          </button>
        </div>

        <div className="module-group">
          <button
            onClick={() => handleModuleSelect("Volunteer")}
            className="module-btn volunteer"
          >
            Volunteer Login
          </button>
          <button
            onClick={() => handleModuleSelect("Volunteer", false)}
            className="register-link"
          >
            Register as Volunteer
          </button>
        </div>

        <div className="module-group">
          <button
            onClick={() => handleModuleSelect("Donors")}
            className="module-btn donors"
          >
            Donors Login
          </button>
          <button
            onClick={() => handleModuleSelect("Donors", false)}
            className="register-link"
          >
            Register as Donor
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
