import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="container">
      <h2>Signin to your PopX account</h2>

      <input type="email" placeholder="Email Address" />
      <input type="password" placeholder="Password" />

      <Link to="/profile">
        <button className="primary">Login</button>
      </Link>
    </div>
  );
}

export default Login;