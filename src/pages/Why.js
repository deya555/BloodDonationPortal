import React from "react";
import Header from "../components/Header";
import imgl from "../assets/images/25LFYcaption1.jpg";
import Footer from "../components/Footer";

const Why = () => {
  return (
    <>
      <Header />

      <div className="text-center mt-4 mb-4">
        <h3>Why donate Blood?</h3>
      </div>

      <div className="container mt-4">
        {/* Section 1 */}
        <div className="row mb-5 align-items-center">
          <div className="col-sm-6">
            <h4>Section Title-1</h4>
            <p>
              Lorem Ipsum is dummy or placeholder text commonly used in graphic
              design, publishing, and web development to fill spaces where
              content will eventually appear, allowing designers to focus on
              layout and visual presentation without the distraction of
              meaningful text. It typically begins with the words “Lorem ipsum
              dolor sit amet, consectetur adipiscing elit” and is designed to
              resemble natural language.
            </p>
          </div>
          <div className="col-sm-6 text-center">
            <img src={imgl} alt="Why donate blood visual" className="about-image img-fluid" />
          </div>
        </div>

        {/* Section 2 */}
        <div className="row mb-5 align-items-center">
          <div className="col-sm-6 text-center">
            <img src={imgl} alt="Why donate blood visual" className="about-image img-fluid" />
          </div>
          <div className="col-sm-6">
            <h4>Section Title-2</h4>
            <p>
              Lorem Ipsum is dummy or placeholder text commonly used in graphic
              design, publishing, and web development to fill spaces where
              content will eventually appear, allowing designers to focus on
              layout and visual presentation without the distraction of
              meaningful text. It typically begins with the words “Lorem ipsum
              dolor sit amet, consectetur adipiscing elit” and is designed to
              resemble natural language.
            </p>
          </div>
        </div>

        {/* Section 3 */}
        <div className="row mb-5 align-items-center">
          <div className="col-sm-6">
            <h4>Section Title-3</h4>
            <p>
              Lorem Ipsum is dummy or placeholder text commonly used in graphic
              design, publishing, and web development to fill spaces where
              content will eventually appear, allowing designers to focus on
              layout and visual presentation without the distraction of
              meaningful text. It typically begins with the words “Lorem ipsum
              dolor sit amet, consectetur adipiscing elit” and is designed to
              resemble natural language.
            </p>
          </div>
          <div className="col-sm-6 text-center">
            <img src={imgl} alt="Why donate blood visual" className="about-image img-fluid" />
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="row mb-4">
          <div className="col-sm-12">
            <h4>T & C</h4>
            <p>
              Lorem Ipsum is dummy or placeholder text commonly used in graphic
              design, publishing, and web development to fill spaces where
              content will eventually appear, allowing designers to focus on
              layout and visual presentation without the distraction of
              meaningful text.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Why;
