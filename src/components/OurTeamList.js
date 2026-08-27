import React, { useEffect, useState } from "react";
import profileImage from "../assets/images/profile.png";
import boy from "../assets/images/boy.png";
import women from "../assets/images/woman.png";
import womens from "../assets/images/womans.png";
import main from "../assets/images/bussiness-man.png";
import axios from "axios";

const OurTeamList = () => {
    const[team,setTeams] = useState([]);
    useEffect(()=>{
        axios.get(`${process.env.REACT_APP_BASE_URL}get-team`).then((ele)=>{
            setTeams(ele.data.data);
        })  
    },[])



    return (
        <div className="row justify-content-center" style={{ background: "#d4dade", paddingBottom: "30px" }}>
            <div className="text-center col-12">
                <h2 style={{ marginTop: "20px", marginBottom: "10px" }}>
                    Our Team
                </h2>
                {/* Paragraph detailing how the team contributes to the cause */}
                <p className="col-lg-8 offset-lg-2 px-3 text-secondary" style={{ marginBottom: "30px", fontSize: "1rem" }}>
                    Our team brings together experts from software engineering, design, operations, and community engagement to drive our mission forward. Each member plays a vital role—from building secure tools and crafting accessible user experiences to organizing grassroots initiatives—ensuring our cause creates a meaningful, long-lasting impact in the communities we serve.
                </p>
            </div>
            {team && team.map((item) => (
                /* col-lg-2 creates 6 items per row on desktop (12 / 2 = 6) */
                <div className="col-lg-2 col-md-4 col-6" key={item.id}>
                    <div style={{ margin: "15px 0" }}>
                        <div className="text-center pt-3">
                            <img 
                                className="card-img-top rounded-circle" 
                                src={item.img} 
                                style={{ height: '90px', width: '90px', objectFit: 'cover' }} 
                                alt={item.name} 
                            />
                        </div>

                        <div className="card-body text-center mt-2 px-1">
                            <h5 className="card-title mb-1" style={{ fontSize: "0.95rem", fontWeight: "600" }}>{item.name}</h5>
                            <p className="card-text text-muted" style={{ fontSize: "0.82rem" }}>{item.role}</p>
                        </div>
                    </div>
                </div>
            ))}
            {team.length==0 && <h2 className="text-center mt-4 mb-4">Teams not found</h2>}
        </div>
    );
};

export default OurTeamList;