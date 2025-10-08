import { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import { getAllMessages, getAllUsers, sendReply, updateRole } from '../Auth/AuthApi';
import './Admin.css'
import { toast } from "react-toastify"

const Admin = () => {
    const [replyText, setReplyText] = useState({});
    const [roleUpdates, setRoleUpdates] = useState({});
    const [messages, setMessages] = useState([]);
    const [users, setUsers] = useState([]);
    const [activeTab, setActiveTab] = useState("messages");

    const handleSendReply = async (msg) => {
        try {
            await sendReply(msg._id, replyText[msg._id])
            toast.success("Replied sent successfully.")
        } catch (error) {
            console.error("something went wrong:", error);
        }
    }
    
    const handleUpdateRole = async (user) => {
        try {
            await updateRole(user._id, roleUpdates[user._id])
            toast.success("Role Updated successfully.")
        } catch (error) {
            console.error("something went wrong:", error);
        }
    }

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const messageRes = await getAllMessages();
                setMessages(messageRes.data.messageData);
                const usersRes = await getAllUsers();
                setUsers(usersRes.data.users)
            } catch (err) {
                console.error("Failed to fetch profile", err);
            }
        };

        fetchMessages();
    }, []);


    return (
        <>
            <Navbar />
            <div className="admin-dashboard">
                <h1>Admin Dashboard</h1>

                {/* Toggle Buttons */}
                <div className="admin-toggle">
                    <button
                        className={activeTab === "messages" ? "active" : ""}
                        onClick={() => setActiveTab("messages")}
                    >
                        User Queries
                    </button>
                    <button
                        className={activeTab === "users" ? "active" : ""}
                        onClick={() => setActiveTab("users")}
                    >
                        Users
                    </button>
                </div>

                {/* Messages Section */}
                {activeTab === "messages" && (
                    <section className="admin-section">
                        <h2>User Messages</h2>
                        <div className="admin-msg-list">
                            {messages
                                .filter((msg) => !msg.reply || msg.reply.trim() === "")
                                .map((msg) => (
                                    <div className="admin-msg-card" key={msg._id}>
                                        <h4>{msg.name} — {msg.email}</h4>
                                        <p><b>Subject:</b> {msg.subject}</p>
                                        <p><b>Message:</b> {msg.message}</p>

                                        <textarea
                                            value={replyText[msg._id] || ""}
                                            onChange={(e) =>
                                                setReplyText({ ...replyText, [msg._id]: e.target.value })
                                            }
                                            placeholder="Write a reply..."
                                        ></textarea>
                                        <button onClick={() => handleSendReply(msg)}>
                                            Send Reply
                                        </button>
                                    </div>
                                ))}
                        </div>
                    </section>
                )}

                {/* Users Section */}
                {activeTab === "users" && (
                    <section className="admin-section">
                        <h2>Manage Users</h2>
                        <div className="admin-user-list">
                            {users.map((user) => (
                                <div className="admin-user-card" key={user._id}>
                                    <h4>{user.name} — {user.email}</h4>
                                    <p><b>Current Role:</b> {user.role}</p>

                                    <select
                                        value={roleUpdates[user._id] || user.role}
                                        onChange={(e) =>
                                            setRoleUpdates({ ...roleUpdates, [user._id]: e.target.value })
                                        }
                                    >
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>

                                    <button onClick={() => handleUpdateRole(user)}>
                                        Update Role
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
            <Footer />
        </>
    )
}

export default Admin