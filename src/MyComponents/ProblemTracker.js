import React from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState, useEffect } from "react";
function ProblemTracker() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [problemName,setProblemName]=useState("");
  const [topic,setTopic]=useState("");
  const [difficulty,setDifficulty]=useState([""]);
  useEffect(() => {
    const fetchProblem = async () => {
      const token = localStorage.getItem("token");
      try {
        if (!token) {
          setError("Please login first.");
          setLoading(false);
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

        if (response.ok) {
          setProblems(data.problems);
        }

        if (!response.ok) {
          throw new Error(data.message || "Something went wrong");
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProblem();
  }, []);
  return (
    <>
      <div>
        {loading ? <p>Loading the Problems...</p> : <p>Loading Complete</p>}
        {error && <p>{error}</p>}
        {problems.map((problem) => {
          return (
            <div key={problem._id}>
              <h3>{problem.problemName}</h3>
              <p>{problem.topic}</p>
              <p>{problem.difficulty}</p>
            </div>
          );
        })}
        {!loading && !error && problems.length === 0 && (
          <p>No problems added yet.</p>
        )}
        <Form>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Problem Name</Form.Label>
            <Form.Control type="text" placeholder="Enter Problem Name" onChange={(e)=>{setProblemName(e.target.value)}} />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Topic</Form.Label>
            <Form.Control type="text" placeholder="Topic..." onChange={(e)=>{setTopic(e.target.value)}} />
          </Form.Group>
          <Form.Select aria-label="Default select example" value="difficulty" onChange={(e)=>{setDifficulty(e.target.value)}}>
            <option value="">Select Difficulty</option>
            <option value="Hard">hard</option>
            <option value="Medium">medium</option>
            <option value="Easy">easy</option>
          </Form.Select>

          <Button variant="primary" type="submit">
            Add Problem
          </Button>
        </Form>
      </div>
    </>
  );
}
export default ProblemTracker;