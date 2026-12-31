// import React, { Component} from 'react'
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useNavigate, Link } from "react-router-dom";
import "./signin.css";
function Signin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmpassword, setConfirmPassword] = useState("");
  const [loading, setLoading]=useState(false);
  const [error,setError]=useState("");
  const handelSignin = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password.trim() || !confirmpassword.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirmpassword) {
      setError("Passwords do not match.");
      return;
    }
    const user = { username:username.trim(), password };

    const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/;

if (password.length < 8) {
setError("Password must contain at least 8 characters.");
return;
}

if (!passwordPattern.test(password)) {
setError("Password must contain an uppercase letter, a number, and a special character.");
return;
}
    try {

      setLoading(true);
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/auth/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });
      const data = await response.json();
      if(!response.ok){
        throw new Error(data.message || "Unable to create account");
      }
      
        navigate("/login");
      
    } catch (error) {
      console.log("Error:", error);
      setError(error.message||"Unable to connect to backend");
    }
    finally{
      setLoading(false);
    }

    //   console.log(user)
  };
  return (
    <div className="signin-page">
      <div className="signin-container">
        <h2 className="signin-title">Welcome to PrepTrack</h2>

        <p className="signin-subtitle">
          Your journey towards placement success starts here.
        </p>

        <Form onSubmit={handelSignin}>
          <Form.Text className="text-muted">
            Sign up for PrepTrack
          </Form.Text>

          <Form.Group className="mb-3">
            <Form.Label>User Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Form.Label className="mt-3">
              Re-enter Password
            </Form.Label>

            <Form.Control
              type="password"
              placeholder="Re-enter Password"
              value={confirmpassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </Form.Group>

          {error && (
            <p className="signin-error">
              {error}
            </p>
          )}

          <Button
            variant="primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </Button>

          <p className="mt-3">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </Form>
      </div>
    </div>
  );
}

export default Signin;
