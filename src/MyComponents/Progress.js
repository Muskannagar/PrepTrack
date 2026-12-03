import React from "react";
import ProgressBar from "react-bootstrap/ProgressBar";
import "./progress.css";
export default function Progress(props) {
  return (
    <div className="container-fluid py-4 px-4">
      
      <div id="prog" className="container fluid text-center py-4">
        
        <h3>Overall Progress </h3>
        <ProgressBar
          striped
          variant="success"
          now={props.p}
          label={`${props.p}%`}
        />
      </div>
    </div>
  );
}
