import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet.</p>

      <Link to="/signup">
        <button className="primary">Create Account</button>
      </Link>

      <Link to="/login">
        <button className="secondary">
          Already Registered? Login
        </button>
      </Link>
    </div>
  );
}

export default Home;