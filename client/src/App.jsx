import "./App.css";
import bgImage from "./assets/bg.jpeg";
import os from "./assets/os.png"
import cg from "./assets/cg.png"
import db from "./assets/db.png"
import { FaHandshake } from "react-icons/fa";
import { FaHeadphonesAlt } from "react-icons/fa";
import { FaLightbulb } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import Navbar from "./features/Navbar/Navbar";
import Footer from "./features/Footer/Footer";
import { useNavigate } from "react-router-dom";
import LandingSections from "./features/LandingSections/LandingSections";



const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <Navbar />
      <header className="hero" id="home" style={{ backgroundImage: `url(${bgImage})` }}>
        <div className="hero-overlay">
          <div className="text_container">
            <h1>INNOVATE. CREATE. </h1>
            <h1>TRANSFORM</h1>
            <button className="cta-btn" onClick={() => navigate('/products')}>Explore Our Products</button>
          </div>
        </div>
      </header>

      <div className="higlight_container">
        <section id="products" className="section highlights" style={{ width: "82vw" }}>
          <h2>⚜  Software Highlights  ⚜</h2>
          <div className="cards">

            <div className="card" onClick={() => navigate('/products')}>
              <div className="flip_card_inner">
                <div className="flip_card_front">

                  <div className="card_img">
                    <img src={os} alt="OS" />
                  </div>
                  <h3>QuantumFlow OS</h3>
                  <p>Seamless performance leap</p>
                </div>
                <div className="flip_card-back">
                  <div className="product-card" style={{ height: "auto", backgroundColor: "transparent", boxShadow: "none" }} >
                    <h3>QuantumFlow OS</h3>
                    <p>$99/month</p>
                    <h4>Streamline business operations with precision and speed.</h4>
                    <p>QuantumFlow OS is an all-in-one enterprise operating system designed to automate workflows, manage projects, and integrate with your existing tools seamlessly.</p>

                  </div>
                </div>
              </div>
            </div>

            <div className="card" onClick={() => navigate('/products')}>
              <div className="flip_card_inner">
                <div className="flip_card_front">
                  <div className="card_img">
                    <img src={db} alt="db" />
                  </div>
                  <h3>DataBridge AI</h3>
                  <p>Insights that evolve</p>
                </div>
                <div className="flip_card-back">
                  <div className="product-card" style={{ height: "auto", backgroundColor: "transparent", boxShadow: "none" }}>
                    <h3>DataBridge AI</h3>
                    <p>$149/month</p>
                    <h4>Transform raw data into actionable intelligence.</h4>
                    <p>DataBridge AI enables businesses to harness machine learning models and advanced analytics to uncover trends, predict outcomes, and drive data-driven decisions.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card" onClick={() => navigate('/products')}>
              <div className="flip_card_inner">
                <div className="flip_card_front">
                  <div className="card_img">
                    <img src={cg} alt="cg" />
                  </div>
                  <h3>CyberGuard Pro</h3>
                  <p>Security without compromise</p>
                </div>
                <div className="flip_card-back">
                  <div className="product-card" style={{ height: "auto", backgroundColor: "transparent", boxShadow: "none" }}>
                    <h3>CyberGuard Pro</h3>
                    <p>$79/month</p>
                    <h4>Your first line of defense against digital threats.</h4>
                    <p>Next-gen security system ensuring 24/7 protection for your enterprise assets.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      </div>

      <section className="logos">
        <div className="img_text">
          <p>Innovation</p>
          <div className="lg_container">
            <FaLightbulb />
          </div>
        </div>
        <div className="img_text">
          <p>Trust</p>
          <div className="lg_container">
            <FaHandshake />
          </div>
        </div>
        <div className="img_text">
          <p>Immersive</p>
          <div className="lg_container">
            <FaHeadphonesAlt />
          </div>
        </div>
        <div className="img_text">
          <p>Technology</p>
          <div className="lg_container">
            <FaReact />
          </div>
        </div>
      </section>

      <LandingSections/>


      <Footer />

    </div>
  );
};

export default Home;


