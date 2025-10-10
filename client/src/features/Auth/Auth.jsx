import React, { useState } from "react";
import "./Auth.css";
import { toast } from "react-toastify";
import { login, register } from "./AuthApi";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

const Auth = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [loginData, setLoginData] = useState({ email: "", password: "" });
    const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();

    const handleToggle = () => setIsSignUp((prev) => !prev);

    // Utility validation functions
    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validatePassword = (password) => /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,20}$/.test(password);

    const handleLogin = async (e) => {
        e.preventDefault();
        const { email, password } = loginData;

        if (!validateEmail(email)) return toast.error("Invalid email format ❌");
        if (password.length < 6) return toast.error("Password must be at least 6 characters ❌");

        try {
            const response = await login(loginData);
            localStorage.setItem("token", response.data.token);
            toast.success("Login Successful 🎉");
            setTimeout(() => navigate("/"), 1500);
        } catch (err) {
            toast.error(`Login Failed ❌:Invalid ID or password`);
            console.error("Login failed: ", err);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const { name, email, password } = signupData;

        if (name.trim().length < 3) return toast.error("Name must be at least 3 characters ❌");
        if (!validateEmail(email)) return toast.error("Invalid email format ❌");
        if (!validatePassword(password))
            return toast.error("Password must include letters and numbers (6–20 chars) ❌");

        try {
            const response = await register(signupData);
            localStorage.setItem("token", response.data.token);
            toast.success("Registration Successful 🎉");
            setTimeout(() => navigate("/"), 1500);
        } catch (err) {
            toast.error("Registration Failed ❌");
            console.error("Registration Failed: ", err);
        }
    };

    return (
        <>
            <Navbar />
            <div className="auth_wrapper">
                <div className={`cont ${isSignUp ? "s--signup" : ""}`}>
                    {/* ---------- SIGN IN ---------- */}
                    <form className="form sign-in" onSubmit={handleLogin}>
                        <h2>Welcome</h2>

                        <label>
                            <span>Email</span>
                            <input
                                type="email"
                                value={loginData.email}
                                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                required
                                maxLength="50"
                                placeholder="Enter your email"
                            />
                        </label>

                        <label>
                            <span>Password</span>
                            <input
                                type="password"
                                value={loginData.password}
                                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                required
                                minLength="6"
                                maxLength="20"
                                placeholder="Enter password"
                            />
                        </label>

                        <button type="submit" className="submit">
                            Sign In
                        </button>
                    </form>

                    {/* ---------- SIGN UP ---------- */}
                    <div className="sub-cont">
                        <div className="img">
                            <div className="img__text m--up">
                                <h3>Don't have an account? Please Sign up!</h3>
                            </div>
                            <div className="img__text m--in">
                                <h3>If you already have an account, just sign in.</h3>
                            </div>
                            <div className="img__btn" onClick={handleToggle}>
                                <span className="m--up">Sign Up</span>
                                <span className="m--in">Sign In</span>
                            </div>
                        </div>

                        <form className="form sign-up" onSubmit={handleRegister}>
                            <h2>Create your Account</h2>

                            <label>
                                <span>Name</span>
                                <input
                                    type="text"
                                    value={signupData.name}
                                    onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                                    required
                                    minLength="3"
                                    maxLength="30"
                                    placeholder="Enter your name"
                                />
                            </label>

                            <label>
                                <span>Email</span>
                                <input
                                    type="email"
                                    value={signupData.email}
                                    onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                                    required
                                    maxLength="50"
                                    placeholder="Enter your email"
                                />
                            </label>

                            <label>
                                <span>Password</span>
                                <input
                                    type="password"
                                    value={signupData.password}
                                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                                    required
                                    minLength="6"
                                    maxLength="20"
                                    placeholder="Create password"
                                />
                            </label>

                            <button type="submit" className="submit">
                                Sign Up
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Auth;
