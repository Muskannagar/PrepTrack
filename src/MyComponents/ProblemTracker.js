import React from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import "./problem.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function ProblemTracker() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [problemName, setProblemName] = useState("");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("");

  useEffect(() => {
    const fetchProblem = async () => {
      const token = localStorage.getItem("token");

      try {
        if (!token) {
          setError("Please login first.");
          return;
        }

        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/api/problems`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Something went wrong");
        }

        setProblems(data.problems);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProblem();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/problems`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            problemName,
            topic,
            difficulty,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add problem");
      }

      setProblems((prevProblems) => [...prevProblems, data.problems]);

      setProblemName("");
      setTopic("");
      setDifficulty("");
    } catch (error) {
      setError(error.message);
    }
  };
  const handleSolved = async (id, solved) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/problems/${id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            solved: solved,
          }),
        },
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to update problem");
      }

      setProblems((prevProblems) =>
        prevProblems.map((problem) =>
          problem._id === id ? data.problems : problem,
        ),
      );
    } catch (error) {
      setError(error.message);
    }
  };
  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/problems/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to delete problem");
      }
      setProblems((prevProblems) =>
        prevProblems.filter((problem) => problem._id !== id),
      );
    } catch (error) {
      setError(error.message);
    }
  };
  return (
    <div className="problem-tracker-page">
      <Link to="/loggedin" className="back-dashboard-link">
        ← Back to Dashboard
      </Link>
      <div className="problem-tracker-header">
        <div>
          <h2>Problem Tracker</h2>
          <p>Track your coding practice and stay consistent.</p>
        </div>

        <div className="problem-count">
          <span>{problems.length}</span>
          <small>Total Problems</small>
        </div>
      </div>

      <div className="problem-tracker-content">
        <div className="problem-form-card">
          <h4>Add New Problem</h4>
          <p className="form-subtitle">
            Keep track of the problems you practice.
          </p>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Problem Name</Form.Label>
              <Form.Control
                className="problem-input"
                type="text"
                placeholder="Enter Problem Name"
                value={problemName}
                onChange={(e) => setProblemName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Topic</Form.Label>
              <Form.Control
                className="problem-input"
                type="text"
                placeholder="Enter Topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Difficulty</Form.Label>
              <Form.Select
                className="problem-input"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                required
              >
                <option value="">Select Difficulty</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </Form.Select>
            </Form.Group>

            <Button className="add-problem-btn" type="submit">
              + Add Problem
            </Button>
          </Form>
        </div>

        <div className="problem-list-section">
          <div className="problem-list-heading">
            <h4>Your Problems</h4>
            <span>{problems.length} Added</span>
          </div>

          {error && <p className="problem-error">{error}</p>}

          {loading ? (
            <p className="problem-message">Loading problems...</p>
          ) : problems.length === 0 ? (
            <div className="problem-empty">
              <h5>No problems added yet!</h5>
              <p>Start by adding your first coding problem.</p>
            </div>
          ) : (
            <div className="problem-list">
              {problems.map((problem) => (
                <div className="problem-card" key={problem._id}>
                  <div className="problem-card-info">
                    <h5>{problem.problemName}</h5>
                    <p>{problem.topic}</p>
                  </div>

                  <span
                    className={`difficulty-badge difficulty-${problem.difficulty.toLowerCase()}`}
                  >
                    {problem.difficulty}
                  </span>
                  <Form.Check
                    type="checkbox"
                    label="Solved"
                    checked={problem.solved}
                    onChange={() => handleSolved(problem._id, !problem.solved)}
                  />
                  <Button
                    className="delete-problem-btn"
                    onClick={() => handleDelete(problem._id)}
                  >
                    Delete
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProblemTracker;
