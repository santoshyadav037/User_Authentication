import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { registerUser, sendVerifyLink } from "../../services/authService";
import { Link, useNavigate } from "react-router-dom";
import "../../App.css";

const Register = () => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    registerUser(email, password)
      .then(async (cred) => {
        await sendVerifyLink(cred.user);
        login(cred.user); // temporarily store user so we can show email on verify page
        alert("Registered! Verification email sent.");
        navigate("/verify-email");
      })
      .catch((err) => alert(err.message));
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Sign Up</h2>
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
          <button type="submit">Create Account</button>
        </form>
        <p>Already have an account? <Link to="/login">Login here</Link></p>
      </div>
    </div>
  );
};

export default Register;
