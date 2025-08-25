import React from "react";
import { useNavigate } from "react-router-dom";

const MyButton = ({ label, to }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(to); // goes to the route specified in props
  };

  return (
    <button 
      onClick={handleClick} 
      style={{
        padding: "10px 20px",
        fontSize: "16px",
        borderRadius: "8px",
        border: "none",
        backgroundColor: "#4CAF50",
        color: "white",
        cursor: "pointer"
      }}
    >
      {label}
    </button>
  );
};

export default MyButton;
