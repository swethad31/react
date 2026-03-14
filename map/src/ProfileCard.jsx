import React from "react";


function ProfileCard({name, location, hobby}){
    return(
        <div style={{
            border : "1px solid #ccc",
            borderRadius: "10px",
            padding: "16px",
            margin: "10px ",
            backgroundColor: "#f9f9f9"
        }}
        >
            <h2>{name}</h2>
            <p><strong>Location:</strong>{location}</p>
            <p><strong>Hobby:</strong>{hobby} </p>
        </div>
    );

}
export default ProfileCard;