function Profile({
  fullName,
  hometown,
  nationality,
  currentLocation,
  aboutMe,
  skills,
}) {
  return (
    <div
      style={{
        marginTop: "20px",
        padding: "15px",
        backgroundColor: "white",
        borderRadius: "10px",
      }}
    >
      <h2>My Profile</h2>

      <p><strong>Full Name:</strong> {fullName}</p>
      <p><strong>Hometown:</strong> {hometown}</p>
      <p><strong>Nationality:</strong> {nationality}</p>
      <p><strong>Current Location:</strong> {currentLocation}</p>

      <h3>About Me</h3>
      <p>{aboutMe}</p>

      <h3>Skills / Hobbies</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default Profile;