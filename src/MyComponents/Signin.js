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
  const handelSignin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim() || !confirmpassword.trim()) {
      alert("Enter Username and Password");
      return;
    }
    if (password !== confirmpassword) {
      alert("Password doesnt match");
      return;
    }
    const user = { username, password };

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/auth/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });
      const data = await response.json();
      console.log("Backend response:", data);
      console.log(user);
      if (response.ok) {
        alert(`Welcome ${username} to PrepTrack`);
        navigate("/login");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log("Error:", error);
      alert("Unable to connect to backend");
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
          <Form.Text className="text-muted">Signin into PrepTrack</Form.Text>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>User Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              onChange={(e) => setUsername(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <Form.Label>Re-enter Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Re-enter Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicCheckbox">
            <Form.Check type="checkbox" label="Check me out" />
          </Form.Group>
          <Button variant="primary" type="submit">
            Create Account
          </Button>
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </Form>
      </div>
    </div>
  );
}

export default Signin;
