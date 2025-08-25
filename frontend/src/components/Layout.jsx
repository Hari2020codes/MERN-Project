import React, { useState } from "react";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      <div
        style={{
          marginLeft: isOpen ? "220px" : "80px",
          padding: "20px",
          width: "100%",
          transition: "margin-left 0.3s",
          
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Layout;
