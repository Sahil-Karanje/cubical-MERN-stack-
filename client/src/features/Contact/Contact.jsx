import Navbar from "../Navbar/Navbar";
import "./contact.css";
import bgImage from "../../assets/bg.jpeg";
import { useEffect, useState } from "react";
import { toast } from "react-toastify"
import axios from "axios"
import { getProfile } from "../Auth/AuthApi";
import MapWithMarkers from "../Map/MapWithMarkers";

const Contact = () => {
    const [messageData, setMessageData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [user, setUser] = useState({});

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await getProfile();
                setUser(res.data);
            } catch (err) {
                console.error("Failed to fetch profile", err);
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setMessageData({
            ...messageData,
            [name]: value
        })
    }
    const token = localStorage.getItem("token");
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:5000/api/message", messageData,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );
            console.log(res.data);
            toast.success("Message sent Successful 🎉");
        } catch (error) {
            toast.error("Message not sent  ❌");
            console.error("Message not sent: ", error);
        }
    };

    return (
        <>
            <Navbar />
            <header className="hero" id="home" style={{ backgroundImage: `url(${bgImage})` }}>
                <div className="hero-overlay">
                    <div className="text_container">
                        <h1>GET IN TOUCH</h1>
                        <p>We're here to listen, build, and collaborate. Reach out and let's create something remarkable.</p>
                        <p>Have a question or a vision? Let’s turn it into reality together.</p>
                    </div>
                </div>
            </header>
            <div className="contact-container">
                <div className="contact-overlay">
                    <div className="contact-content" style={{ backgroundColor: "white" }}>
                        <form onSubmit={handleSubmit} className="contact-form">
                            <h2>GET IN TOUCH</h2>
                            <div>
                                <input type="text" name="name" onChange={handleChange} value={messageData.name} placeholder={user.name ? user.name : "name"} maxLength={30} required />
                                <input type="email" name="email" onChange={handleChange} value={messageData.email} placeholder={user.email ? user.email : "email"} maxLength={30} required />
                                <input type="text" name="subject" onChange={handleChange} value={messageData.subject} placeholder="Subject" maxLength={30} required />
                                <textarea style={{ backgroundColor: "white", color: "black", textAlign: "center" }} placeholder="Message" name="message" onChange={handleChange} value={messageData.message} rows="4" maxLength={300} required></textarea>
                                <button type="submit">SEND MESSAGE</button>
                            </div>
                            <div className="contact_form_belowText">
                                <h3>We Build Software That Works Like a Team Member!</h3>
                                <ul>
                                    <li>From trade execution to client tracking—everything just clicks.</li>
                                    <li>Let’s discuss how our solutions can make your business run smarter. Get in touch today!</li>
                                    <li>Want software that truly feels like part of your team? Reach out—we’d love to help!</li>
                                </ul>
                            </div>
                        </form>

                        <div className="contact-info">
                            <h3>Address:</h3>
                            <p>Gundecha Onclave, Sakinaka, Mumbai, India</p>

                            <h3>Email:</h3>
                            <p>info@techosolutions.com</p>

                            <h3>Phone:</h3>
                            <p>+91 9876543210</p>

                            <div className="map-container">
                                <MapWithMarkers />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <footer id="contact" className="footer">
                <div className="footer-content">
                    <h3>Cubical</h3>
                    <p>Contact: info@cubical.tech</p>
                    <div className="social-icons">
                        <a href="#"><i className="fab fa-twitter"></i></a>
                        <a href="#"><i className="fab fa-linkedin"></i></a>
                        <a href="#"><i className="fab fa-github"></i></a>
                    </div>
                    <div className="footer-links">
                        <a href="#">Careers</a>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">App Solutions</a>
                    </div>
                </div>
                <p className="copyright">© {new Date().getFullYear()} Cubical. All rights reserved.</p>
            </footer>
        </>
    );
};

export default Contact;
