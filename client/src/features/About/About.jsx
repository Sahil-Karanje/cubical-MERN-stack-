import Navbar from '../Navbar/Navbar'
import './about.css'
import team1 from '../../assets/vipin.png'
import team2 from '../../assets/sriram.png'
import bg from '../../assets/bg.jpeg'
import Footer from '../Footer/Footer'
import Card from './components/card/Card'
import ScrollReveal from '../ScrollRevealAnimation/ScrollReaveal'

const cardsData = [
    {
        title: "We Know Broking Inside Out",
        info: "Our team comes from the broking and finance world. We understand the everyday challenges brokers face — and we've built tools that tackle them head-on. From risk tracking to client management, we've got you covered."
    },
    {
        title: "We Build Smart, Simple Technology",
        info: "Our products are fast, reliable, and easy to use. Whether it’s online trading, tracking performance, or confirming trades — everything is designed to work smoothly and save you time."
    },
    {
        title: "We Think About Your Clients Too",
        info: "Your success depends on your clients — and we get that. That’s why our platforms help you serve your clients better, faster, and more transparently. More trust = more business."
    }
];

const About = () => {
    return (
        <>
            <Navbar />
            <header className="hero" id="home" style={{ backgroundImage: `url(${bg})` }}>
                <div className="hero-overlay">
                    <div className="text_container">
                        <h1>WE DON’T JUST IMAGINE SOLUTIONS – WE BUILD THEM.
                        </h1>
                    </div>
                </div>
            </header>

            <ScrollReveal direction='up'>
                <div className="about-page">
                    <div className="about_overlay">
                        <h1 className="about-title">OUR MISSION & VISION</h1>

                        {/* Mission & Vision */}
                        <div className="mission-vision">
                            <div className="card" style={{ height: "10%" }}>
                                <h3>OUR MISSION</h3>
                                <p>
                                    The company’s core area of focus is to provide integrated solutions for the broking and financial community within the Pan-Indian region.
                                </p>
                            </div>
                            <div className="card" style={{ height: "10%" }}>
                                <h3>OUR VISION</h3>
                                <p>
                                    To be the most trusted technology partner delivering excellence and value through innovation, integrity, and customer-centric solutions.
                                </p>
                            </div>
                        </div>

                        {/* Team Section */}
                        <div className="team-section">
                            <h2>MEET THE VISIONARIES</h2>
                            <div className="team-members">
                                <div className="member">
                                    <img src={team2} alt="Alex Chen" />
                                    <h4>Sriram Subramaniam</h4>
                                    <p>Founder</p>
                                    <p style={{ color: "black" }}>Sriram is someone who truly sees the bigger picture, technically sharp & incredibly grounded. From building the core systems of India Infoline to now leading Xtremsoft, his vision & calm inspire confidence in everything we do.</p>
                                </div>
                                <div className="member">
                                    <img src={team1} alt="Jane Doe" />
                                    <h4>Vipin Bokariya</h4>
                                    <p>Co-founder</p>
                                    <p style={{ color: "black" }}>Vipin Bokariya is the heart and brain behind Xtremsoft — a builder at core who’s been simplifying complex tech for over 20 years. His vision? To make automation feel effortless and powerful for every finance professional out there.</p>
                                </div>
                            </div>
                        </div>

                        {/* Journey & Achievements */}
                        <div className="bottom-section">
                            <div className="journey">
                                <h3>COMPANY JOURNEY</h3>
                                <div className="timeline">
                                    <div className="year">
                                        <h4>2007</h4>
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
                                    <li>🏢 Built for Brokers.</li>
                                    <li>🔥 Powered by Passion.</li>
                                    <li>🎯 Driven by Simplicity.</li>
                                </ul>
                            </div>

                            <div className="achievements">
                                <h3>ACHIEVEMENTS & CLIENTS</h3>
                                <ul>
                                    <li><span style={{ color: "red" }}>❤</span> 900,000 Satisfied Users</li>
                                    <li>☕ 13,500 Cups of Chai</li>
                                    <li>👩‍💻 43,029 Development Hours</li>
                                </ul>
                                <div className="clients">
                                    <span>🌐 GlobalDynamics</span>
                                    <span>⚙️ TechFusion</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ScrollReveal>
            <hr />
            <ScrollReveal direction='up'>
                <section className='what-we-do'>
                    <p>At Xtremsoft, we create software that helps brokers and financial firms across India run their business smoothly, securely, and smartly. We don’t just build products — we solve real problems.</p>
                    <div className="info-section">
                        {cardsData.map((card, index) => (
                            <Card key={index} title={card.title} info={card.info} />
                        ))}
                    </div>
                </section>
            </ScrollReveal>

            <Footer />
        </>
    )
}

export default About