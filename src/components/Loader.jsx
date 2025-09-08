// src/components/Loader.jsx
import React from "react";
import "./Loader.css"; // custom styles for the dot

const Loader = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="loader-dot"></div>
    </div>
  );
};

export default Loader;
