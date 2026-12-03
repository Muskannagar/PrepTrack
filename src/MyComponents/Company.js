import React, { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import './company.css'
export default function Company() {
    const [tcsStatus, setTcsStatus]=useState(localStorage.getItem("tcsStatus")||"");
    const [googleStatus, setGoogleStatus]=useState(localStorage.getItem("googleStatus")||"");
    const [amazonStatus, setAmazonStatus]=useState(localStorage.getItem("amazonStatus")||"");
    useEffect(()=>{
      localStorage.setItem("tcsStatus",tcsStatus)
    },[tcsStatus])
    useEffect(()=>{
      localStorage.setItem("googleStatus",googleStatus)
    },[googleStatus])
    useEffect(()=>{
      localStorage.setItem("amazonStatus",amazonStatus)
    },[amazonStatus])
  return (
    <div id='company' className="container mx-10">
        <h4 id="comp" className="text-center ">Company Tracker</h4>
      <Container>
        <Row md={3}>
          <Col>
            <h5 className="text-center">TCS</h5>
            <Form.Select aria-label="Default select example" label="Select a status" value={tcsStatus} onChange={(e)=>setTcsStatus(e.target.value)}>
              <option label="Select a status"></option>
              <option value="1">Preparing</option>
              <option value="2">Applied</option>
              <option value="3">Not Started</option>
            </Form.Select>
          </Col>
          <Col xs={6}>
            <h5 className="text-center">Google</h5>
            <Form.Select aria-label="Default select example" value={googleStatus} onChange={(e)=>setGoogleStatus(e.target.value)}>
              <option>Select a status</option>
              <option value="1">Preparing</option>
              <option value="2">Applied</option>
              <option value="3">Not Started</option>
            </Form.Select>
          </Col>
          <Col>
            <h5 className="text-center">Amazon</h5>
            <Form.Select aria-label="Default select example" value={amazonStatus} onChange={(e)=>setAmazonStatus(e.target.value)}>
              <option>Select a status</option>
              <option value="1">Preparing</option>
              <option value="2">Applied</option>
              <option value="3">Not Started</option>
            </Form.Select>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
