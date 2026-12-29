// import React, { Component} from 'react'
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "./login.css";
function Login({ updateUsername }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handelLogin = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password.trim()) {
      setError("Enter Username and Password");
      return;
    }
    const user = { username: username.trim(), password };

    try {
      setLoading(true);
      // const token=localStorage.getItem("token");
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(user),
        },
      );
      const data = await response.json();
      console.log("Backend response:", data);
      console.log(user);
      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      if (!data.token) {
        throw new Error("Authentication token was not received.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("username", username.trim());

      updateUsername(username.trim());
      navigate("/loggedin");
    } catch (error) {
      setError(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
    //   console.log(user)
  };
  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">Welcome to PrepTrack</h2>
        <p className="login-subtitle">
          Your journey towards placement success starts here.
        </p>

        <Form onSubmit={handelLogin}>
          <Form.Text className="text-muted">Login into PrepTrack</Form.Text>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>User Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
               value={password}
              
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
          {error && (
  <p className="login-error">
    {error}
  </p>
)}
          <Button variant="primary" type="submit" disabled={loading}>
  {loading ? "Logging in..." : "Login"}
</Button>
          <p>
            Want to create new account? <Link to="/">SignUp</Link>
          </p>
        </Form>
      </div>
    </div>
  );
}

export default Login;
