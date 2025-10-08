import Navbar from '../Navbar/Navbar'
import './about.css'
import team1 from '../../assets/team1.jpeg'
import team2 from '../../assets/team2.jpeg'
import team3 from '../../assets/team3.jpeg'
import bg from '../../assets/bg.jpeg'
import Footer from '../Footer/Footer'

const About = () => {
    return (
        <>
            <Navbar />
            <header className="hero" id="home" style={{ backgroundImage: `url(${bg})` }}>
                <div className="hero-overlay">
                    <div className="text_container">
                        <h1>Driven by purpose, powered by innovation.</h1>
                    </div>
                </div>
            </header>
            <div className="about-page">
                <div className="about_overlay">
                    <h1 className="about-title">OUR MISSION & VISION</h1>

                    {/* Mission & Vision */}
                    <div className="mission-vision">
                        <div className="card" style={{height:"10%"}}> 
                            <h3>OUR MISSION</h3>
                            <p>
                                To empower businesses globally with innovative solutions that
                                drive growth and efficiency.
                            </p>
                        </div>
                        <div className="card" style={{height:"10%"}}>
                            <h3>OUR VISION</h3>
                            <p>
                                To be the most trusted technology partner delivering excellence
                                and value through innovation.
                            </p>
                        </div>
                    </div>

                    {/* Team Section */}
                    <div className="team-section">
                        <h2>MEET THE TEAM</h2>
                        <div className="team-members">
                            <div className="member">
                                <img src={team1} alt="Jane Doe" />
                                <h4>Jane Doe</h4>
                                <p>CEO & Founder</p>
                            </div>
                            <div className="member">
                                <img src={team2} alt="Alex Chen" />
                                <h4>Alex Chen</h4>
                                <p>Lead Developer</p>
                            </div>
                            <div className="member">
                                <img src={team3} alt="Sara Khan" />
                                <h4>Sara Khan</h4>
                                <p>Head of Product</p>
                            </div>
                        </div>
                    </div>

                    {/* Journey & Achievements */}
                    <div className="bottom-section">
                        <div className="journey">
                            <h3>COMPANY JOURNEY</h3>
                            <div className="timeline">
                                <div className="year">
                                    <h4>2018</h4>
                                    <p>Founded</p>
                                </div>
                                <div className="year">
                                    <h4>2020</h4>
                                    <p>Expanded</p>
                                </div>
                                <div className="year">
                                    <h4>2024</h4>
                                    <p>Expansion</p>
                                </div>
                            </div>
                            <ul>
                                <li>✅ Advanced QuantumFlow OS</li>
                                <li>✅ Got "Contributor of the Year"</li>
                            </ul>
                        </div>

                        <div className="achievements">
                            <h3>ACHIEVEMENTS & CLIENTS</h3>
                            <ul>
                                <li>✅ 500+ Successful Deployments</li>
                                <li>✅ 98% Client Satisfaction Rate</li>
                            </ul>
                            <div className="clients">
                                <span>🌐 GlobalDynamics</span>
                                <span>⚙️ TechFusion</span>
                                <span>💼 Comsign</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </>
    )
}

export default About