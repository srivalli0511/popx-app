import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="container">
      <h2>Create your PopX account</h2>

      <input type="text" placeholder="Full Name" />
      <input type="text" placeholder="Phone Number" />
      <input type="email" placeholder="Email Address" />
      <input type="password" placeholder="Password" />
      <input type="text" placeholder="Company Name" />

      <p>Are you an Agency?</p>

      <label>
        <input type="radio" name="agency" /> Yes
      </label>

      <label>
        <input type="radio" name="agency" /> No
      </label>

      <br /><br />

      <Link to="/profile">
        <button className="primary">Create Account</button>
      </Link>
    </div>
  );
}

export default Signup;