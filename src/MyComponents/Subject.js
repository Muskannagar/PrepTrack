import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import ProgressBar from "react-bootstrap/ProgressBar";
import Form from "react-bootstrap/Form";
import "./subject.css";
export default function Subject({ updateOverallProgress }) {
  const [checked, setChecked] = useState(
    JSON.parse(localStorage.getItem("checked")) || {},
  );
  const clickCheckBox1 = (e) => {
    const topic = e.target.name;
    setChecked((prev) => ({
      ...prev,
      [topic]: e.target.checked,
    }));
    if (e.target.checked) {
      setProg1((prog1) => prog1 + 25);
    } else {
      setProg1((prog1) => prog1 - 25);
    }
  };

  const [prog1, setProg1] = useState(+localStorage.getItem("prog1") || 0);
  const clickCheckBox2 = (e) => {
    const topic = e.target.name;
    setChecked((prev) => ({
      ...prev,
      [topic]: e.target.checked,
    }));
    if (e.target.checked) {
      setProg2((prog2) => prog2 + 25);
    } else {
      setProg2((prog2) => prog2 - 25);
    }
  };
  const [prog2, setProg2] = useState(+localStorage.getItem("prog2") || 0);
  const clickCheckBox3 = (e) => {
    const topic = e.target.name;
    setChecked((prev) => ({
      ...prev,
      [topic]: e.target.checked,
    }));
    if (e.target.checked) {
      setProg3((prog3) => prog3 + 25);
    } else {
      setProg3((prog3) => prog3 - 25);
    }
  };
  const [prog3, setProg3] = useState(+localStorage.getItem("prog3") || 0);
  const overall = (prog1 + prog2 + prog3) / 3;
  useEffect(() => {
    updateOverallProgress(overall.toFixed(1));
  }, [overall, updateOverallProgress]);
  useEffect(() => {
    localStorage.setItem("prog1", prog1);
    console.log(prog1);
  }, [prog1]);
  useEffect(() => {
    localStorage.setItem("prog2", prog2);
    console.log(prog2);
  }, [prog2]);
  useEffect(() => {
    localStorage.setItem("prog3", prog3);
    console.log(prog3);
  }, [prog3]);
  useEffect(() => {
    localStorage.setItem("checked", JSON.stringify(checked));
    console.log(checked);
  }, [checked]);
  // useEffect (()=>{
  //   alert("your react app will launch now in 3 2 1...0")
  // },[])
  // console.log(overall)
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
                onChange={clickCheckBox1}
              />
              <Form.Check
                aria-label="option 1"
                name="LinkedList"
                label="Linked List"
                checked={checked.LinkedList || false}
                onChange={clickCheckBox1}
              />
              <Form.Check
                aria-label="option 1"
                name="Queue"
                label="Queue"
                checked={checked.Queue || false}
                onChange={clickCheckBox1}
              />
              <Form.Check
                aria-label="option 1"
                name="Trees"
                label="Trees"
                checked={checked.Trees || false}
                onChange={clickCheckBox1}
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
                onChange={clickCheckBox2}
              />
              <Form.Check
                aria-label="option 1"
                label="CPU scheduling"
                name="cs"
                checked={checked.cs || false}
                onChange={clickCheckBox2}
              />
              <Form.Check
                aria-label="option 1"
                label="Memory Management"
                name="mm"
                checked={checked.mm || false}
                onChange={clickCheckBox2}
              />
              <Form.Check
                aria-label="option 1"
                label="Deadlocks"
                name="dl"
                checked={checked.dl || false}
                onChange={clickCheckBox2}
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
                onChange={clickCheckBox3}
              />
              <Form.Check
                aria-label="option 1"
                label="TCP/IP models"
                name="tcp"
                checked={checked.tcp || false}
                onChange={clickCheckBox3}
              />
              <Form.Check
                aria-label="option 1"
                label="HTTP/HTTPS"
                name="http"
                checked={checked.http || false}
                onChange={clickCheckBox3}
              />
              <Form.Check
                aria-label="option 1"
                label="TCP vs UDP"
                name="udp"
                checked={checked.udp || false}
                onChange={clickCheckBox3}
              />
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
