import React from "react";
import "./LandingSections.css";
import img1 from "../../assets/innovating_the_future.jpeg"
import img2 from "../../assets/digital_trust.jpeg"
import img3 from "../../assets/transformation.jpeg"

const LandingSections = () => {
  const sections = [
    {
      title: "Innovating the Future",
      text: "At the core of our mission lies innovation. We constantly explore cutting-edge technologies to build solutions that redefine efficiency and performance across industries.",
      img: img1, // add image path here
    },
    {
      title: "Empowering Digital Trust",
      text: "Security and reliability are the cornerstones of our software ecosystem. We ensure every solution is crafted with transparency and trust, empowering users with peace of mind.",
      img: img2, // add image path here
    },
    {
      title: "Driving Intelligent Transformation",
      text: "We integrate AI-driven insights and automation to help businesses make smarter decisions, accelerate growth, and unlock new possibilities in the digital era.",
      img: img3, // add image path here
    },
  ];

  return (
    <div className="landing-sections">
      {sections.map((sec, index) => (
        <div
          className={`landing_section ${
            index % 2 === 0 ? "normal-layout" : "reverse-layout"
          }`}
          key={index}
        >
          <div className="text-content">
            <h2>{sec.title}</h2>
            <p>{sec.text}</p>
          </div>
          <div className="image-content">
            <img src={sec.img} alt={sec.title} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LandingSections;
