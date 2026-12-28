import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import ProgressBar from "react-bootstrap/ProgressBar";
import Form from "react-bootstrap/Form";
import "./subject.css";
export default function Subject({ updateOverallProgress , refreshDashboardStats}) {
  const [checked, setChecked] = useState({});
  useEffect(() => {
    const fetchProgress = async () => {
      const token = localStorage.getItem("token");

      console.log("TOKEN EXISTS:", !!token);

      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/api/progress`,
          {
            method: "GET",
            cache: "no-store",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        const data = await response.json();
        //       alert(
        //   `Token exists: ${!!token}\n` +
        //   `Status: ${response.status}\n` +
        //   `Response: ${JSON.stringify(data)}`
        // );
        console.log("STATUS:", response.status);
        console.log("RESPONSE:", data);

        if (response.ok) {
          setChecked(data.progress?.checkedTopics || {});
        }
      } catch (error) {
        alert("Progress fetch error: " + error.message);
        console.log("FETCH ERROR:", error);
      }
    };

    fetchProgress();
  }, []);

  const handleCheckBoxChange = async (e) => {
    const topic = e.target.name;
    const isChecked = e.target.checked;

    const updatedChecked = {
      ...checked,
      [topic]: isChecked,
    };

    setChecked(updatedChecked);

    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/progress`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            checkedTopics: updatedChecked,
          }),
        },
      );

      const data = await response.json();

      console.log("SAVE STATUS:", response.status);
      console.log("SAVE RESPONSE:", data);

      if (!response.ok) {
        console.log("Progress not saved:", data.message);
      }
      refreshDashboardStats();
    } catch (error) {
      console.log("SAVE ERROR:", error);
    }
  };
  const prog1 =
    ["array", "LinkedList", "Queue", "Trees"].filter(
      (topic) => checked?.[topic],
    ).length * 25;
  const prog2 =
    ["pm", "cs", "mm", "dl"].filter((topic) => checked?.[topic]).length * 25;
  const prog3 =
    ["osi", "tcp", "http", "udp"].filter((topic) => checked?.[topic]).length *
    25;
  const overall = (prog1 + prog2 + prog3) / 3;
  useEffect(() => {
    updateOverallProgress(overall.toFixed(1));
  }, [overall, updateOverallProgress]);

  return (
    <>
      <div id="subject" className="container">
        <h3 id="subj" className="text-center">
          Subjects Topic Tracker
        </h3>
        <Container>
          <Row>
            <Col className="subjbox">
              DSA
              <ProgressBar
                className="my-4"
                striped
                variant="success"
                now={prog1}
                label={`${prog1}%`}
              />
              <Form.Check
                aria-label="option 1"
                name="array"
                label="Arrays"
                checked={checked.array || false}
                onChange={handleCheckBoxChange}
              />
              <Form.Check
                aria-label="option 1"
                name="LinkedList"
                label="Linked List"
                checked={checked.LinkedList || false}
                onChange={handleCheckBoxChange}
              />
              <Form.Check
                aria-label="option 1"
                name="Queue"
                label="Queue"
                checked={checked.Queue || false}
                onChange={handleCheckBoxChange}
              />
              <Form.Check
                aria-label="option 1"
                name="Trees"
                label="Trees"
                checked={checked.Trees || false}
                onChange={handleCheckBoxChange}
              />
            </Col>
            <Col className="subjbox">
              Operating System
              <ProgressBar
                className="my-4"
                striped
                variant="success"
                now={prog2}
                label={`${prog2}%`}
              />
              <Form.Check
                aria-label="option 1"
                label="Process Management"
                name="pm"
                checked={checked.pm || false}
                onChange={handleCheckBoxChange}
              />
              <Form.Check
                aria-label="option 1"
                label="CPU scheduling"
                name="cs"
                checked={checked.cs || false}
                onChange={handleCheckBoxChange}
              />
              <Form.Check
                aria-label="option 1"
                label="Memory Management"
                name="mm"
                checked={checked.mm || false}
                onChange={handleCheckBoxChange}
              />
              <Form.Check
                aria-label="option 1"
                label="Deadlocks"
                name="dl"
                checked={checked.dl || false}
                onChange={handleCheckBoxChange}
              />
            </Col>
            <Col className="subjbox">
              Computer Networks
              <ProgressBar
                className="my-4"
                striped
                variant="success"
                now={prog3}
                label={`${prog3}%`}
              />
              <Form.Check
                aria-label="option 1"
                label="OSI model"
                name="osi"
                checked={checked.osi || false}
                onChange={handleCheckBoxChange}
              />
              <Form.Check
                aria-label="option 1"
                label="TCP/IP models"
                name="tcp"
                checked={checked.tcp || false}
                onChange={handleCheckBoxChange}
              />
              <Form.Check
                aria-label="option 1"
                label="HTTP/HTTPS"
                name="http"
                checked={checked.http || false}
                onChange={handleCheckBoxChange}
              />
              <Form.Check
                aria-label="option 1"
                label="TCP vs UDP"
                name="udp"
                checked={checked.udp || false}
                onChange={handleCheckBoxChange}
              />
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
