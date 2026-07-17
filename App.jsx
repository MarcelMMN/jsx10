import { useState } from "react";
import Profile from "./Profile";

function App() {
  const [name, setName] = useState("");
  const [surname, setSurName] = useState("");
  const [hometown, setHometown] = useState("");
  const [location, setLocation] = useState("");
  const [nationality, setNationality] = useState("");
  const [about, setAbout] = useState("");

  const hobbies = ['Volleyball', 'Boxing', 'Farming', 'Playing CS2'];

  const [showProfile, setShowProfile] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("About Me submitted!");
  };

  return (
    <div
      style={{
        backgroundColor: "#e5e7eb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "900px",
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "30px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "25px" }}>
          About Me Application
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label>Full Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Surname:</label>
            <input
              type="text"
              value={surname}
              onChange={(e) => setSurName(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Hometown:</label>
            <input
              type="text"
              value={hometown}
              onChange={(e) => setHometown(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Nationality:</label>
            <input
              type="text"
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Current Location:</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>About Me:</label>
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              style={{
                width: "100%",
                height: "100px",
                padding: "10px",
                marginTop: "5px",
                border: "1px solid #ccc",
                borderRadius: "6px",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              backgroundColor: "#2563eb",
              color: "white",
              cursor: "pointer",
            }}
          >
            Submit
          </button>
        </form>

        <div style={{ marginTop: "20px" }}>
          <button
            onClick={() => setShowProfile(!showProfile)}
            style={{
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              backgroundColor: "#2563eb",
              color: "white",
              cursor: "pointer",
            }}
          >
            {showProfile ? "Hide About Me" : "Show About Me"}
          </button>
        </div>

        {showProfile && (
          <Profile
            fullName={`${name} ${surname}`}
            hometown={hometown}
            nationality={nationality}
            currentLocation={location}
            aboutMe={about}
            skills={hobbies}
          />
        )}
      </div>
    </div>
  );
}

export default App;