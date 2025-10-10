import "./App.css";
import bgImage from "./assets/bg.jpeg";
import { FaHandshake } from "react-icons/fa";
import { FaHeadphonesAlt } from "react-icons/fa";
import { FaLightbulb } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import Navbar from "./features/Navbar/Navbar";
import Footer from "./features/Footer/Footer";
import { useNavigate } from "react-router-dom";
import LandingSections from "./features/LandingSections/LandingSections";
import { IoIosChatbubbles } from "react-icons/io";
import { MdArchitecture } from "react-icons/md";
import { FaCode } from "react-icons/fa";
import { GrTestDesktop } from "react-icons/gr";
import { FaPaperPlane } from "react-icons/fa";
import QualitiesSection from "./features/QualitySection/QualitiesSection";
import ScrollReveal from "./features/ScrollRevealAnimation/ScrollReaveal";

const products = [
  {
    "id": 8,
    "name": "Franchisee Onboarding Process",
    "info": "The goal of this onboarding process is to speed up the turnaround time (TAT) at both the sales and operations levels, making it easier and faster for everyone involved.",
    "imgurl": "/uploads/1760077250587-Untitled-design-96-400x248.png",
    "created_at": "2025-10-10T06:20:51.056Z"
  },
  {
    "id": 7,
    "name": "E-CHOWKIDAR for PMLA Compliance",
    "info": "E-CHOWKIDAR is a powerful detection tool designed by the expert team of Xtremsoft Technologies, to help the financial sector easily monitor and detect suspicious activities. This tool helps generate alerts for trades, Demat account (DP) transactions and financial transactions. It also screens clients’ databases as per the Prevention of Money Laundering Act (PMLA) regulated by the Government of India. Additionally, it helps create reports for the Financial Intelligence Unit (FIU), meeting government requirements.",
    "imgurl": "/uploads/1760077195920-Untitled-design-95-400x248.png",
    "created_at": "2025-10-10T06:19:56.282Z"
  }, {
    "id": 6,
    "name": "Re-eKYC (Online KYC update Data)",
    "info": "After the success of e-KYC for online paperless account opening, we are now introducing Re-KYC, a compliance process that ensures clients can easily update their personal details and related documents online. This will help keep information accurate and up-to-date, while meeting regulatory requirements. All changes or updates done by the client will be sent to the back office through an API provided by the back office vendor.",
    "imgurl": "/uploads/1760077142727-Untitled-1-1-400x248.png",
    "created_at": "2025-10-10T06:19:03.120Z"
  }
]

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

      <ScrollReveal direction="up">
        <div className="higlight_container">
          <section id="products" className="section highlights" style={{ width: "82vw" }}>
            <section className="logos" style={{ marginBottom: "30px" }}>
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

            <h2>⚜  Software Highlights  ⚜</h2>
            <div className="cards">

              {products.map((product) => (
                <div className="flip-card" key={product.id}>
                  <div className="flip-card-inner">
                    {/* Front Side */}
                    <div className="flip-card-front">
                      <img src={"http://localhost:5000" + product.imgurl} alt={product.name} className="product-image" />
                      <h3 className="product-title">{product.name}</h3>
                    </div>

                    {/* Back Side */}
                    <div className="flip-card-back">
                      <h4>About</h4>
                      <p className="product-info">{product.info}</p>
                      <button className="details-button">View Details</button>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </section>
        </div>
      </ScrollReveal>

      <ScrollReveal direction="up">
        <LandingSections />
      </ScrollReveal>

      <ScrollReveal direction="left">
        <section className="how-we-work">
          <div className="hww_heading">
            <h1>From Brief to Breakthrough: How We Work</h1>
          </div>
          <div className="hww_cards_container">
            <div className="hww_card">
              <div className="hww_circleWrapper" >
                <svg className="hww_circleSvg" viewBox="0 0 100 100">
                  <circle className="hww_circleTrack" cx="50" cy="50" r="45" />
                  <circle className="meet_circleProgress" cx="50" cy="50" r="45" />
                </svg>
                <div className="hww_circleIcon test" style={{ color: "#007BFF" }}>
                  <IoIosChatbubbles />
                </div>
              </div>
              <h4>1. MEETING</h4>
              <hr />
              <p>We take time to understand how your business works, the challenges you face, and what your customers need, so we can create the right solution for you.</p>
            </div>
            <div className="hww_card">
              <div className="hww_circleWrapper">
                <svg className="hww_circleSvg" viewBox="0 0 100 100">
                  <circle className="hww_circleTrack" cx="50" cy="50" r="45" />
                  <circle className="arch_circleProgress" cx="50" cy="50" r="45" />
                </svg>
                <div className="hww_circleIcon test" style={{ color: "#6C63FF" }}>
                  <MdArchitecture />
                </div>
              </div>
              <h4>2. ARCHITECT</h4>
              <hr />
              <p>We take time to understand how your business works, the challenges you face, and what your customers need, so we can create the right solution for you.</p>
            </div>
            <div className="hww_card">
              <div className="hww_circleWrapper">
                <svg className="hww_circleSvg" viewBox="0 0 100 100">
                  <circle className="hww_circleTrack" cx="50" cy="50" r="45" />
                  <circle className="dev_circleProgress" cx="50" cy="50" r="45" />
                </svg>
                <div className="hww_circleIcon test" style={{ color: "#00BFA6" }}>
                  <FaCode />
                </div>
              </div>

              <h4>3. DEVELOP</h4>
              <hr />
              <p>We take time to understand how your business works, the challenges you face, and what your customers need, so we can create the right solution for you.</p>
            </div>
            <div className="hww_card">
              <div className="hww_circleWrapper">
                <svg className="hww_circleSvg" viewBox="0 0 100 100">
                  <circle className="hww_circleTrack" cx="50" cy="50" r="45" />
                  <circle className="test_circleProgress" cx="50" cy="50" r="45" />
                </svg>
                <div className="hww_circleIcon test" style={{ color: "#FFC107" }}>
                  <GrTestDesktop />
                </div>
              </div>
              <h4>4. TEST</h4>
              <hr />
              <p>We take time to understand how your business works, the challenges you face, and what your customers need, so we can create the right solution for you.</p>
            </div>
            <div className="hww_card">
              <div className="hww_circleWrapper">
                <svg className="hww_circleSvg" viewBox="0 0 100 100">
                  <circle className="hww_circleTrack" cx="50" cy="50" r="45" />
                  <circle className="launch_circleProgress" cx="50" cy="50" r="45" />
                </svg>
                <div className="hww_circleIcon">
                  <FaPaperPlane />
                </div>
              </div>
              <h4>5. LAUNCH</h4>
              <hr />
              <p>We take time to understand how your business works, the challenges you face, and what your customers need, so we can create the right solution for you.</p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal direction="right">
        <QualitiesSection />
      </ScrollReveal>


      <Footer />

    </div>
  );
};

export default Home;


