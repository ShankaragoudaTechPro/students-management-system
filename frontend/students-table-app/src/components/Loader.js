import React from "react";

function Loader() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "60px"
      }}
    >
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>

      <p style={{ marginTop: "10px", fontWeight: "500" }}>
        Loading Students...
      </p>
    </div>
  );
}

export default Loader;