import React, { useEffect, useState } from "react";
import { auth } from "../services/firebase"; // correct path
import { sendEmailVerification, signOut } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";

export default function VerifyEmail() {
  const [isVerified, setIsVerified] = useState(false);
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();

  // Check email verification status every few seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      await auth.currentUser.reload();
      if (auth.currentUser.emailVerified) {
        setIsVerified(true);
        clearInterval(interval);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleResend = async () => {
    if (auth.currentUser) {
      setSending(true);
      await sendEmailVerification(auth.currentUser);
      alert("Verification email sent!");
      setSending(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Verify Your Email
        </h1>
        <p className="mb-4 text-gray-700 text-center">
          Please check your email and verify your account to continue.
        </p>

        <div className="flex flex-col gap-4">
          <button
            onClick={handleResend}
            disabled={sending}
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {sending ? "Sending..." : "Resend Email"}
          </button>

          <button
            onClick={handleLogout}
            className="bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
          >
            Logout
          </button>

          <button
            onClick={handleDashboard}
            disabled={!isVerified}
            className={`py-2 rounded ${
              isVerified
                ? "bg-green-600 hover:bg-green-700 text-white"
                : "bg-gray-400 text-gray-100 cursor-not-allowed"
            }`}
          >
            Go to Dashboard
          </button>

          <div className="flex justify-between mt-2 text-sm text-gray-700">
            <Link to="/login" className="hover:underline text-blue-600">
              Back to Login
            </Link>
            <Link to="/register" className="hover:underline text-blue-600">
              Back to Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
