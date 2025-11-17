import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth, db, storage } from "./firebase";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  getDocs,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { format } from "date-fns";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import jsPDF from "jspdf";
import "./App.css";

function VolunteerDashboard({ user }) {
  const [activeSection, setActiveSection] = useState("overview");
  const [volunteerProfile, setVolunteerProfile] = useState(null);
  const [availability, setAvailability] = useState({
    monday: { available: false, startTime: "09:00", endTime: "17:00" },
    tuesday: { available: false, startTime: "09:00", endTime: "17:00" },
    wednesday: { available: false, startTime: "09:00", endTime: "17:00" },
    thursday: { available: false, startTime: "09:00", endTime: "17:00" },
    friday: { available: false, startTime: "09:00", endTime: "17:00" },
    saturday: { available: false, startTime: "09:00", endTime: "17:00" },
    sunday: { available: false, startTime: "09:00", endTime: "17:00" },
  });
  const [skills, setSkills] = useState([]);
  const [idProofFile, setIdProofFile] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const availableSkills = [
    "Teaching",
    "Medical Aid",
    "Event Planning",
    "Fundraising",
    "IT Support",
    "Gardening",
    "Cooking",
    "Driving",
    "Photography",
    "Social Media",
    "Counseling",
    "Carpentry",
    "Painting",
    "Music",
    "Sports Coaching",
  ];

  useEffect(() => {
    loadVolunteerData();
  }, [user]);

  const loadVolunteerData = async () => {
    try {
      const volunteerDoc = await getDoc(doc(db, "volunteers", user.uid));
      if (volunteerDoc.exists()) {
        const data = volunteerDoc.data();
        setVolunteerProfile(data);
        setAvailability(data.availability || availability);
        setSkills(data.skills || []);
        setActivities(data.activities || []);
      } else {
        // Create initial profile
        const initialProfile = {
          email: user.email,
          name: "",
          phone: "",
          address: "",
          skills: [],
          availability: availability,
          activities: [],
          totalHours: 0,
          eventsAttended: 0,
          certificatesEarned: 0,
          idProofUrl: "",
          createdAt: new Date(),
        };
        await setDoc(doc(db, "volunteers", user.uid), initialProfile);
        setVolunteerProfile(initialProfile);
      }
    } catch (error) {
      console.error("Error loading volunteer data:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveVolunteerData = async (updates) => {
    try {
      await updateDoc(doc(db, "volunteers", user.uid), updates);
      setVolunteerProfile((prev) => ({ ...prev, ...updates }));
    } catch (error) {
      console.error("Error saving volunteer data:", error);
      alert("Error saving data. Please try again.");
    }
  };

  const handleAvailabilityChange = (day, field, value) => {
    const newAvailability = {
      ...availability,
      [day]: { ...availability[day], [field]: value },
    };
    setAvailability(newAvailability);
    saveVolunteerData({ availability: newAvailability });
  };

  const handleSkillToggle = (skill) => {
    const newSkills = skills.includes(skill)
      ? skills.filter((s) => s !== skill)
      : [...skills, skill];
    setSkills(newSkills);
    saveVolunteerData({ skills: newSkills });
  };

  const handleIdProofUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const storageRef = ref(
        storage,
        `volunteers/${user.uid}/id_proof/${file.name}`
      );
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);
      setIdProofFile(downloadURL);
      saveVolunteerData({ idProofUrl: downloadURL });
      alert("ID proof uploaded successfully!");
    } catch (error) {
      console.error("Error uploading ID proof:", error);
      alert("Error uploading file. Please try again.");
    }
  };

  const generateCertificate = (activity) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("Volunteer Certificate", 105, 30, { align: "center" });
    doc.setFontSize(16);
    doc.text("Invictus Organization", 105, 50, { align: "center" });
    doc.setFontSize(14);
    doc.text("This is to certify that", 105, 80, { align: "center" });
    doc.setFontSize(18);
    doc.text(user.email, 105, 100, { align: "center" });
    doc.setFontSize(14);
    doc.text(`has successfully completed the volunteer activity:`, 105, 120, {
      align: "center",
    });
    doc.text(activity.title, 105, 135, { align: "center" });
    doc.text(`on ${format(new Date(activity.date), "PPP")}`, 105, 150, {
      align: "center",
    });
    doc.text(`Hours contributed: ${activity.hours}`, 105, 165, {
      align: "center",
    });
    doc.setFontSize(12);
    doc.text(`Certificate issued on ${format(new Date(), "PPP")}`, 105, 190, {
      align: "center",
    });
    doc.save(
      `volunteer_certificate_${activity.title.replace(/\s+/g, "_")}.pdf`
    );
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const renderProfile = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>My Volunteer Profile</h2>
      </div>
      <div className="profile-content">
        <div className="profile-section">
          <h3>Personal Information</h3>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={volunteerProfile?.name || ""}
              onChange={(e) => saveVolunteerData({ name: e.target.value })}
              placeholder="Enter your full name"
            />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              value={volunteerProfile?.phone || ""}
              onChange={(e) => saveVolunteerData({ phone: e.target.value })}
              placeholder="Enter your phone number"
            />
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea
              value={volunteerProfile?.address || ""}
              onChange={(e) => saveVolunteerData({ address: e.target.value })}
              placeholder="Enter your address"
              rows="3"
            />
          </div>
        </div>

        <div className="profile-section">
          <h3>Availability Schedule</h3>
          <p>Set your weekly availability for volunteer opportunities</p>
          {Object.entries(availability).map(([day, schedule]) => (
            <div key={day} className="availability-row">
              <label className="day-label">
                <input
                  type="checkbox"
                  checked={schedule.available}
                  onChange={(e) =>
                    handleAvailabilityChange(day, "available", e.target.checked)
                  }
                />
                {day.charAt(0).toUpperCase() + day.slice(1)}
              </label>
              {schedule.available && (
                <div className="time-inputs">
                  <input
                    type="time"
                    value={schedule.startTime}
                    onChange={(e) =>
                      handleAvailabilityChange(day, "startTime", e.target.value)
                    }
                  />
                  <span>to</span>
                  <input
                    type="time"
                    value={schedule.endTime}
                    onChange={(e) =>
                      handleAvailabilityChange(day, "endTime", e.target.value)
                    }
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="profile-section">
          <h3>Skills & Interests</h3>
          <p>Select the skills you can offer as a volunteer</p>
          <div className="skills-grid">
            {availableSkills.map((skill) => (
              <label key={skill} className="skill-checkbox">
                <input
                  type="checkbox"
                  checked={skills.includes(skill)}
                  onChange={() => handleSkillToggle(skill)}
                />
                {skill}
              </label>
            ))}
          </div>
        </div>

        <div className="profile-section">
          <h3>ID Proof Upload</h3>
          <p>Upload your ID proof (Aadhaar, PAN, Voter ID) for verification</p>
          <input
            type="file"
            accept="image/*,.pdf"
            onChange={handleIdProofUpload}
            className="file-input"
          />
          {volunteerProfile?.idProofUrl && (
            <p className="upload-status">✓ ID proof uploaded successfully</p>
          )}
        </div>
      </div>
    </div>
  );

  const renderOverview = () => (
    <div className="dashboard-card">
      <h2>Volunteer Portal</h2>
      <p>Contribute to Invictus causes and track your volunteer activities.</p>
      <div className="volunteer-features">
        <div
          className="feature-card"
          onClick={() => setActiveSection("profile")}
        >
          <h3>My Profile</h3>
          <p>Manage your volunteer profile, skills, and availability</p>
          <button className="feature-btn">Update Profile</button>
        </div>
        <div
          className="feature-card"
          onClick={() => setActiveSection("opportunities")}
        >
          <h3>Available Opportunities</h3>
          <p>Browse and sign up for volunteer opportunities</p>
          <button className="feature-btn">Find Opportunities</button>
        </div>
        <div
          className="feature-card"
          onClick={() => setActiveSection("activities")}
        >
          <h3>My Activities</h3>
          <p>Track your volunteer hours and activities</p>
          <button className="feature-btn">View Activities</button>
        </div>
        <div
          className="feature-card"
          onClick={() => setActiveSection("events")}
        >
          <h3>Community Events</h3>
          <p>Join community events and gatherings</p>
          <button className="feature-btn">Browse Events</button>
        </div>
      </div>
    </div>
  );

  const renderOpportunities = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>Available Opportunities</h2>
      </div>
      <div className="opportunities-content">
        <div className="filters">
          <select>
            <option>All Categories</option>
            <option>Community Service</option>
            <option>Environmental</option>
            <option>Education</option>
            <option>Healthcare</option>
          </select>
          <input type="text" placeholder="Search opportunities..." />
          <button className="action-btn primary">Search</button>
        </div>
        <div className="opportunities-grid">
          <div className="opportunity-card">
            <h3>Community Garden Maintenance</h3>
            <p>
              Help maintain local community gardens and teach sustainable
              farming practices.
            </p>
            <div className="opportunity-details">
              <span>📅 Every Saturday, 9 AM - 12 PM</span>
              <span>📍 Downtown Community Center</span>
              <span>👥 5-10 volunteers needed</span>
            </div>
            <button className="action-btn primary">Sign Up</button>
          </div>
          <div className="opportunity-card">
            <h3>Senior Center Assistance</h3>
            <p>
              Provide companionship and assistance to elderly community members.
            </p>
            <div className="opportunity-details">
              <span>📅 Monday, Wednesday, Friday afternoons</span>
              <span>📍 Senior Community Center</span>
              <span>👥 3-5 volunteers needed</span>
            </div>
            <button className="action-btn primary">Sign Up</button>
          </div>
          <div className="opportunity-card">
            <h3>Beach Cleanup</h3>
            <p>
              Join environmental efforts to keep our beaches clean and
              sustainable.
            </p>
            <div className="opportunity-details">
              <span>📅 First Sunday of each month</span>
              <span>📍 Local Beach</span>
              <span>👥 10-15 volunteers needed</span>
            </div>
            <button className="action-btn primary">Sign Up</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActivities = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>My Activities</h2>
      </div>
      <div className="activities-content">
        <div className="activity-stats">
          <div className="stat-card">
            <h3>Total Hours</h3>
            <p className="stat-number">47.5</p>
          </div>
          <div className="stat-card">
            <h3>Events Attended</h3>
            <p className="stat-number">12</p>
          </div>
          <div className="stat-card">
            <h3>Certificates Earned</h3>
            <p className="stat-number">3</p>
          </div>
        </div>
        <div className="activity-log">
          <h3>Recent Activities</h3>
          <div className="activity-item">
            <div className="activity-info">
              <h4>Community Garden Maintenance</h4>
              <p>Helped plant seasonal vegetables and maintained garden beds</p>
              <span>📅 March 15, 2024 • 3 hours</span>
            </div>
            <span className="activity-status completed">Completed</span>
          </div>
          <div className="activity-item">
            <div className="activity-info">
              <h4>Senior Center Visit</h4>
              <p>
                Provided companionship and assisted with recreational activities
              </p>
              <span>📅 March 12, 2024 • 2.5 hours</span>
            </div>
            <span className="activity-status completed">Completed</span>
          </div>
          <div className="activity-item upcoming">
            <div className="activity-info">
              <h4>Beach Cleanup</h4>
              <p>Environmental conservation and community cleanup</p>
              <span>📅 March 20, 2024 • 4 hours</span>
            </div>
            <span className="activity-status upcoming">Upcoming</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEvents = () => (
    <div className="dashboard-card">
      <div className="section-header">
        <button
          className="back-btn"
          onClick={() => setActiveSection("overview")}
        >
          ← Back to Overview
        </button>
        <h2>Community Events</h2>
      </div>
      <div className="events-content">
        <div className="event-filters">
          <select>
            <option>All Events</option>
            <option>Workshops</option>
            <option>Social Gatherings</option>
            <option>Fundraisers</option>
          </select>
          <button className="action-btn primary">Filter</button>
        </div>
        <div className="events-grid">
          <div className="event-card">
            <h3>Volunteer Appreciation Dinner</h3>
            <p>
              Celebrate the contributions of our amazing volunteers with a
              special dinner event.
            </p>
            <div className="event-details">
              <span>📅 April 15, 2024 • 6:00 PM</span>
              <span>📍 Community Hall</span>
              <span>🎟️ Free for volunteers</span>
            </div>
            <button className="action-btn primary">RSVP</button>
          </div>
          <div className="event-card">
            <h3>Leadership Workshop</h3>
            <p>
              Develop leadership skills and learn about community organizing.
            </p>
            <div className="event-details">
              <span>📅 March 25, 2024 • 10:00 AM</span>
              <span>📍 Training Center</span>
              <span>🎟️ Registration required</span>
            </div>
            <button className="action-btn primary">Register</button>
          </div>
          <div className="event-card">
            <h3>Monthly Volunteer Meetup</h3>
            <p>Connect with fellow volunteers and share experiences.</p>
            <div className="event-details">
              <span>📅 Every last Friday • 7:00 PM</span>
              <span>📍 Local Cafe</span>
              <span>🎟️ Casual gathering</span>
            </div>
            <button className="action-btn primary">Join</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Volunteer Dashboard - Invictus</h1>
        <div className="user-info">
          <span>Welcome, Volunteer {user.email}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {activeSection === "overview" && renderOverview()}
        {activeSection === "profile" && renderProfile()}
        {activeSection === "opportunities" && renderOpportunities()}
        {activeSection === "activities" && renderActivities()}
        {activeSection === "events" && renderEvents()}
      </main>
    </div>
  );
}

export default VolunteerDashboard;
