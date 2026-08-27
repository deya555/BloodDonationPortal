import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from "axios";

const Contact = () => {
  const[name,setName] = useState("");
  const[email,setEmail] = useState("");
  const[mobile,setMobile] = useState("");
  const[message,setMessage] = useState("");

  const submit = (e) => {
    e.preventDefault();

    const payload = {
      "name": name,
      "email": email,
      "mobile": mobile,
      "message": message
    }
    if (name === "" || email === "" || mobile === "" || message === "") {
      alert("Please fill all the fields");
    } else {
      axios.post(`${process.env.REACT_APP_BASE_URL}contact`, payload).then((ele)=>{
        setName("");
        setEmail("");
        setMobile("");
        setMessage("");
        alert("contact successfully sent");
      })
    }
  }

  return (
    <>
      <Header />
      <div className="container">
        <div className="text-center mt-4">
          <h2>Connect with us</h2>
        </div>

        <div className="row contact-container mt-4">
          {/* Left Column: Map & Address Info */}
          <div className="col-md-6 mb-4">
            <div className="ratio ratio-4x3 mb-3">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.75512370247!2d75.7625272756251!3d23.179135879064354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396375255b13bac9%3A0xb240786696dde6ed!2sMy%20Project%20HD!5e0!3m2!1sen!2sbd!4v1784553656277!5m2!1sen!2sbd"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Google Maps"
              ></iframe>
            </div>

            <p>
              <strong style={{ color: "red" }}>Address:</strong> House #24,
              Amberkhana Road, Sylhet 3100, Bangladesh
            </p>
            <p>
              <strong style={{ color: "red" }}>Email:</strong> contact@redstream.org
            </p>
            <p>
              <strong style={{ color: "red" }}>Phone:</strong> +880 1712-345678
            </p>
            <p>
              <strong style={{ color: "red" }}>Emergency Hotline:</strong> +880
              1912-345678
            </p>
          </div>

          {/* Right Column: Contact Form */}
          <div className="col-md-6">
            <form>
              <div className="form-group mb-3">
                <label htmlFor="name">Name:</label>
                <input value={name} type="text" onChange={(e)=>setName(e.target.value)} className="form-control" />
              </div>

              <div className="form-group mb-3">
                <label htmlFor="email">Email:</label>
                <input value={email} type="email" onChange={(e)=>setEmail(e.target.value)} className="form-control" />
              </div>

              <div className="form-group mb-3">
                <label htmlFor="phone">Number:</label>
                <input value={mobile} type="tel" onChange={(e)=>setMobile(e.target.value)} className="form-control" />
              </div>

              <div className="form-group mb-3">
                <label htmlFor="message">Message:</label>
                <textarea
                  id="message"
                  value={message}
                   className="form-control"
                  rows="4"
                  onChange={(e)=>setMessage(e.target.value)}
                 
                >{message}</textarea>
              </div>

              <div className="form-group">
                <button type="submit" onClick={submit} className="btn btn-danger w-100">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default Contact;