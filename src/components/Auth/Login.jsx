import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { loginUser } from "../../services/authService";
import { Link, useNavigate } from "react-router-dom";
import "../../App.css";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    loginUser(email, password)
      .then((cred) => {
        const u = cred.user;
        if (!u.emailVerified) {
          // do not keep them logged in to protected routes until verified
          login(u);
          alert("Please verify your email first.");
          navigate("/verify-email");
          return;
        }
        login(u);
        alert("Logged in successfully!");
        navigate("/dashboard");
      })
      .catch((err) => alert(err.message));
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <label>Email:</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Password:</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
        <p style={{ marginTop: 8 }}>
          <Link to="/forgot-password">Forgot password?</Link>
        </p>
        <p>New user? <Link to="/register">Create an account</Link></p>
      </div>
    </div>
  );
};

export default Login;
