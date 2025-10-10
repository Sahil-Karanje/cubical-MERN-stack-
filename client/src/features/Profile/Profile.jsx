import React, { useEffect, useState } from "react";
import "./profile.css";
import { getMessages, getProfile, logout } from "../Auth/AuthApi";
import Navbar from "../Navbar/Navbar";
import bgImage from "../../assets/bg.jpeg"
import { useNavigate } from "react-router-dom";
import Footer from "../Footer/Footer";

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await getProfile();
                setUser(res.data);
                const messageRes = await getMessages();
                setMessages(messageRes.data.messageData);
            } catch (err) {
                console.error("Failed to fetch profile", err);
            }
        };

        fetchProfile();
    }, []);

    if (!user) {
        return <div className="loading">Loading profile...</div>;
    }

    const handleLogout =  ()=>{
        logout();
        navigate('/');
    }

    const getInitial = (name) => name?.charAt(0).toUpperCase();

    return (
        <>
            <Navbar />
            <header className="hero" id="home" style={{ backgroundImage: `url(${bgImage})` }}>
                <div className="hero-overlay">
                    <div className="profile-container">
                        <div className="profile-card">
                            <div className="profile-avatar">
                                <span>{getInitial(user.name)}</span>
                            </div>

                            <h2>{user.name}</h2>

                            <div className="profile-details">
                                <p>
                                    <strong>Email:</strong> {user.email}
                                </p>
                            </div>

                            {/* <button className="edit-btn">Edit Profile</button> */}
                            {user.role == "admin"?<button className="edit-btn" onClick={()=>navigate('/admin')}>Admin Pannel</button>:""}
                        </div>
                    </div>
                </div>
            </header>

            <div className="messages-page">
                <h2>Your Messages</h2>
                <p className="messages-tagline">
                    Stay connected — view your queries and our team’s replies here.
                </p>

                <div className="messages-container">
                    {messages.length > 0 ? (
                        messages.map((msg) => (
                            <div className="message-card" key={msg._id}>
                                <div className="msg-header">
                                    <h4>{msg.subject}</h4>
                                    <span className="msg-date">
                                        {new Date(msg.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                <div className="msg-body">
                                    <p>
                                        <strong>Your Message:</strong> {msg.message}
                                    </p>
                                    <div
                                        className={`reply-box ${msg.reply ? "has-reply" : "no-reply"
                                            }`}
                                    >
                                        <strong>Admin Reply:</strong>
                                        <p>{msg.reply ? msg.reply : "No reply yet. Please check later."}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="no-msg">You haven’t sent any messages yet.</p>
                    )}
                </div>
            </div>

            <div className="logut_container">
                <button className="logout_btn" onClick={handleLogout}>Logout</button>
            </div>

            <Footer/>
        </>
    );
};

export default Profile;
