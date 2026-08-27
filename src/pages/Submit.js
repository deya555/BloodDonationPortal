import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Submit = () => {
  const navigate = useNavigate();

  return (
    <>
      <Header />
      <div
        style={{
          background: "rgb(244, 244, 244)",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        <div className="container">
          <div
            className="card text-center shadow-sm"
            style={{
              padding: "40px 20px",
              maxWidth: "600px",
              margin: "0 auto",
              borderRadius: "12px",
            }}
          >
            {/* Green Checkmark Icon */}
            <div className="mb-3">
              <span
                style={{
                  fontSize: "50px",
                  color: "#28a745",
                  lineHeight: "1",
                }}
              >
                ✓
              </span>
            </div>

            <h2 className="text-success mb-3">Response Submitted!</h2>
            <p className="lead text-secondary mb-4">
              Your response has been submitted. Our team will contact you soon.
            </p>

            <div>
              <button
                onClick={() => navigate(-1)}
                className="btn btn-outline-danger me-2"
              >
                ← Go Back
              </button>
              <button
                onClick={() => navigate("/")}
                className="btn btn-danger"
              >
                Go to Home
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Submit;