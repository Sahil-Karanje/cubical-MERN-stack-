import React, { useState } from "react";
import "./Auth.css"; // add your styling here
import { toast } from "react-toastify"
import { login, register } from "./AuthApi";
import { useNavigate } from "react-router-dom";

const Auth = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [loginData, setLoginData] = useState({ email: "", password: "" });
    const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });


    const navigate = useNavigate();

    const handleToggle = () => {
        setIsSignUp((prev) => !prev);
    };

    const handleLogin = async (e) => {
        console.log("login")
        e.preventDefault();
        try {
            const response = await login(loginData);
            localStorage.setItem("token", response.data.token);

            toast.success("Login Successful 🎉");

            setTimeout(() => {
                navigate('/');
            }, 2000);

        } catch (err) {
            toast.error("Login Failed ❌");
            console.error("Login failed: ", err);
        }
    }

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await register(signupData);
            localStorage.setItem("token", response.data.token);
            toast.success("Registration Successful 🎉");

            // delay navigation
            setTimeout(() => {
                navigate("/");
            }, 2000);

        } catch (err) {
            toast.error("Registration Failed ❌");
            console.error("Registration Failed: ", err);
        }
    }

    return (
        <div className="auth_wrapper">


            <div className={`cont ${isSignUp ? "s--signup" : ""}`}>
                <form className="form sign-in" onSubmit={handleLogin}>
                    <h2>Welcome</h2>
                    <label>
                        <span>Email</span>
                        <input
                            type="email"
                            value={loginData.email}
                            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                            required />

                    </label>
                    <label>
                        <span>Password</span>
                        <input
                            type="password"
                            value={loginData.password}
                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                            required />
                    </label>
                    <button type="submit" className="submit">
                        Sign In
                    </button>
                </form>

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
                                required
                                type="text"
                                value={signupData.name}
                                onChange={(e) => setSignupData({ ...signupData, name: e.target.value })} />
                        </label>
                        <label>
                            <span>Email</span>
                            <input
                                required
                                type="email"
                                value={signupData.email}
                                onChange={(e) => setSignupData({ ...signupData, email: e.target.value })} />
                        </label>
                        <label>
                            <span>Password</span>
                            <input
                                required
                                type="password"
                                value={signupData.password}
                                onChange={(e) => setSignupData({ ...signupData, password: e.target.value })} />
                        </label>
                        <button type="submit" className="submit">
                            Sign Up
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Auth;
