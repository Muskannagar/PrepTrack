import React, { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "./company.css";
export default function Company({refreshDashboardStats}) {
  const [tcsStatus, setTcsStatus] = useState("");
  const [googleStatus, setGoogleStatus] = useState("");
  const [amazonStatus, setAmazonStatus] = useState("");
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          `${process.env.REACT_APP_API_URL}/api/progress`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            cache: "no-store",
          },
        );
        const data = await res.json();
        if (res.ok) {
          const companyObject = data.progress?.companies;
          setTcsStatus(companyObject?.tcsStatus || "");
          setGoogleStatus(companyObject?.googleStatus || "");
          setAmazonStatus(companyObject?.amazonStatus || "");
        }
      } catch (error) {
        console.log("Error in fetching progress :", error);
      }
    };
    fetchProgress();
  }, []);
  const handleCompanyChange = async (company, value) => {
    const updatedCompanies = {
      tcsStatus: tcsStatus,
      googleStatus: googleStatus,
      amazonStatus: amazonStatus,
      [company]: value,
    };
    setAmazonStatus(updatedCompanies.amazonStatus);
    setGoogleStatus(updatedCompanies.googleStatus);
    setTcsStatus(updatedCompanies.tcsStatus);
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/progress`,
        {
          method: "PUT",
          cache: "no-store",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            companies: updatedCompanies,
          }),
        },
      );
      const data = await response.json();
      console.log("save status :", response.status);
      if (response.ok) {
        console.log("Companies saved successfully", data);
      } else {
        console.log("Failed to save:", data);
      }
      refreshDashboardStats();
    } catch (error) {
      console.log("Error to save companies status :", error);
    }
  };
  return (
    <div id="company" className="container mx-10">
      <h4 id="comp" className="text-center ">
        Company Tracker
      </h4>
      <Container>
        <Row className="company-grid">
          <Col className="company-card">
            <h5 className="text-center">TCS</h5>
            <Form.Select
              aria-label="Default select example"
              label="Select a status"
              value={tcsStatus}
              onChange={(e) => handleCompanyChange("tcsStatus", e.target.value)}
            >
              <option label="Select a status"></option>
              <option value="1">Preparing</option>
              <option value="2">Applied</option>
              <option value="3">Not Started</option>
            </Form.Select>
          </Col>
          <Col className="company-card">
            <h5 className="text-center">Google</h5>
            <Form.Select
              aria-label="Default select example"
              value={googleStatus}
              onChange={(e) =>
                handleCompanyChange("googleStatus", e.target.value)
              }
            >
              <option label="Select a status"></option>
              <option value="1">Preparing</option>
              <option value="2">Applied</option>
              <option value="3">Not Started</option>
            </Form.Select>
          </Col>
          <Col className="company-card">
            <h5 className="text-center">Amazon</h5>
            <Form.Select
              aria-label="Default select example"
              value={amazonStatus}
              onChange={(e) =>
                handleCompanyChange("amazonStatus", e.target.value)
              }
            >
              <option label="Select a status"></option>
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
