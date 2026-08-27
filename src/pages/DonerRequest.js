// import React, { useState } from "react";
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import bannerImage from "../assets/images/Blood-Bank.jpg";
// import { Link } from "react-router-dom";
// import axios from "axios";

// const DonerRequest = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [bloodGroup, setBloodGroup] = useState("");
//   const [remarks, setRemarks] = useState("");
//   const[isError,setIsError] = useState(false);
//   const[iSuccess,setIsSuccess] = useState("");

//   const submitForm = () => {
//     setIsError("");
//     setIsSuccess("");
//     if(name === "" || email === "" || mobile === "" || bloodGroup === "" || remarks === ""){
//       setIsError("Please fill the required form");
//     }else{
//       const payload = {
//         "name": name,
//         "email": email,
//         "mobile": mobile,
//         "bloodGroup": bloodGroup,
//         "remarks": remarks
//       }
//       axios.post(`${process.env.REACT_APP_BASE_URL}donor`, payload).then((ele)=>{
//         setName("");
//         setEmail("");
//         setMobile("");
//         setBloodGroup("");
//         setRemarks("");
//         setIsSuccess("Donor request submitted successfully");
//       })
//     }
//   }
//   return (
//     <>
//       <Header />

//       <div
//         style={{
//           background: "rgb(244, 244, 244)",
//           paddingTop: "10px",
//           paddingBottom: "20px",
//         }}
//       >
//         <div className="container">
//           <div className="text-center">
//             <h2>Become a Donor</h2>
//           </div>
//           <div className="card" style={{ padding: "20px", margin: "10px" }}>
//             <div className="row">
//               <div className="col-sm-6">
//                 <img
//                   src={bannerImage}
//                   style={{ width: "100%" }}
//                   alt="Blood Bank"
//                 />
//               </div>
//               <div className="col-sm-6">
//                 {isError && <div className="alert alert-danger" role="alert">
//                   {isError}
//                 </div>}
//                 {iSuccess && <div className="alert alert-success" role="alert">
//                   {iSuccess}
//                 </div>}
//                 <div className="form-group">
//                   <label htmlFor="name">Name:</label>
//                   <input
//                     type="text"
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="Enter your Name"
//                     className="form-control"
//                   />
//                 </div>
//                 <div className="form-group mt-4">
//                   <label htmlFor="email">Email:</label>
//                   <input
//                     type="email"
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="Enter your Email"
//                     className="form-control"
//                   />
//                 </div>
//                 <div className="form-group mt-4">
//                   <label htmlFor="phone">Number:</label>
//                   <input
//                     type="text"
//                     onChange={(e) => setMobile(e.target.value)}
//                     placeholder="Enter your number"
//                     className="form-control"
//                   />
//                 </div>
//                 <div className="form-group mt-4">
//                   <label htmlFor="bloodGroup">Blood group:</label>
//                   <input
//                     type="text"
//                     onChange={(e) => setBloodGroup(e.target.value)}
//                     placeholder="Enter your Blood group:"
//                     className="form-control"
//                   />
//                 </div>
//                 <div className="form-group mt-4">
//                   <label htmlFor="remarks">Remarks:</label>
//                 <textarea onChange={(e) => setRemarks(e.target.value)}
//                  className="form-control"></textarea>
//                  </div>
//                  <div className="form-group mt-4">
//                     <Link onClick={submitForm} to={'/submit'} className="btn btn-danger">Submit Request</Link>
//                  </div>

//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
    

//       <Footer />
//     </>
//   );
// };

// export default DonerRequest;

import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import bannerImage from "../assets/images/Blood-Bank.jpg";
import { useNavigate } from "react-router-dom"; // 1. Change Link to useNavigate
import axios from "axios";

const DonerRequest = () => {
  const navigate = useNavigate(); // 2. Initialize navigate hook
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [remarks, setRemarks] = useState("");
  const [isError, setIsError] = useState(false);
  const [iSuccess, setIsSuccess] = useState("");

  const submitForm = (e) => {
    e.preventDefault(); // Prevent accidental form reload
    setIsError("");
    setIsSuccess("");

    if (name === "" || email === "" || mobile === "" || bloodGroup === "" || remarks === "") {
      setIsError("Please fill the required form");
    } else {
      const payload = { name, email, mobile, bloodGroup, remarks };

      // 3. Make Axios request, navigate ONLY after backend responds
      axios.post(`${process.env.REACT_APP_BASE_URL}donor`, payload)
        .then((ele) => {
          setName("");
          setEmail("");
          setMobile("");
          setBloodGroup("");
          setRemarks("");
          setIsSuccess("Donor request submitted successfully");
          navigate("/submit"); // Safe redirect after request finishes
        })
        .catch((err) => {
          setIsError("Failed to submit request to server");
        });
    }
  };

  return (
    <>
      <Header />
      <div style={{ background: "rgb(244, 244, 244)", paddingTop: "10px", paddingBottom: "20px" }}>
        <div className="container">
          <div className="text-center">
            <h2>Become a Donor</h2>
          </div>
          <div className="card" style={{ padding: "20px", margin: "10px" }}>
            <div className="row">
              <div className="col-sm-6">
                <img src={bannerImage} style={{ width: "100%" }} alt="Blood Bank" />
              </div>
              <div className="col-sm-6">
                {isError && <div className="alert alert-danger">{isError}</div>}
                {iSuccess && <div className="alert alert-success">{iSuccess}</div>}

                <div className="form-group">
                  <label>Name:</label>
                  <input type="text" onChange={(e) => setName(e.target.value)} value={name} placeholder="Enter your Name" className="form-control" />
                </div>
                <div className="form-group mt-4">
                  <label>Email:</label>
                  <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder="Enter your Email" className="form-control" />
                </div>
                <div className="form-group mt-4">
                  <label>Number:</label>
                  <input type="text" onChange={(e) => setMobile(e.target.value)} value={mobile} placeholder="Enter your number" className="form-control" />
                </div>
                <div className="form-group mt-4">
                  <label>Blood group:</label>
                  <input type="text" onChange={(e) => setBloodGroup(e.target.value)} value={bloodGroup} placeholder="Enter your Blood group:" className="form-control" />
                </div>
                <div className="form-group mt-4">
                  <label>Remarks:</label>
                  <textarea onChange={(e) => setRemarks(e.target.value)} value={remarks} className="form-control"></textarea>
                </div>
                
                {/* 4. Changed <Link> to a standard <button> bound to submitForm */}
                <div className="form-group mt-4">
                  <button type="button" onClick={submitForm} className="btn btn-danger">
                    Submit Request
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DonerRequest;
