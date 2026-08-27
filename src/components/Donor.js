import React from "react";
import { Link } from "react-router-dom";

const Donor = () => {
  return (
    <div className="row justify-content-center" style={{ marginTop: '20px', marginBottom: '20px' }}>
      <div className="col-12 col-md-10 text-center">
        
        <h2 style={{ color: 'red', marginBottom: '24px', marginTop: '20px', fontWeight: 'bold' }}>
          BECOME A DONOR
        </h2>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: "90%", fontSize: '1.25rem', lineHeight: '1.8' }}>
            <p className="mb-4">
              Welcome to Red Stream, where every donation creates hope and every donor becomes a lifesaver. By joining our community of blood donors, you can make a real difference in the lives of patients who need blood for emergencies, surgeries, accidents, cancer treatments, and other critical medical conditions. A single blood donation can help save multiple lives and provide hope to families during their most difficult moments.
            </p>
            <p className="mb-4">
              At Red Stream, we make the donation process simple, secure, and convenient. Create your donor profile, receive reminders when you're eligible to donate again, keep track of your donation history, and stay updated on blood donation drives and urgent requests. Our platform connects generous donors with those in need, helping hospitals and blood banks maintain a safe and reliable blood supply.
            </p>
            <p className="mb-4">
              Every drop of blood has the power to change a life. Whether you are donating for the first time or have donated many times before, your kindness can make a lasting impact on your community. Join Red Stream today and become part of a compassionate network dedicated to saving lives—one donation at a time.
            </p>
          </div>
        </div>

        <div className="text-center mt-4">
           <Link to={'/doner-request'} className="btn btn-danger btn-block" style={{marginTop:' 10px'}}>
                        Join Us
                    </Link>
        </div>

      </div>
    </div>
  );
};

export default Donor;