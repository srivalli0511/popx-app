function Profile() {
  return (
    <div className="container">
      <h2>Account Settings</h2>

      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <img
          src="https://i.pravatar.cc/100?img=5"
          alt="Profile"
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        <div>
          <h3>Marry Doe</h3>
          <p>marrydoe@gmail.com</p>
        </div>
      </div>

      <p style={{ marginTop: "20px" }}>
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
        Magna Aliquyam Erat.
      </p>
    </div>
  );
}

export default Profile;