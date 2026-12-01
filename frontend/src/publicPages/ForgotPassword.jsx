import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import Input from "../utils/Input.jsx";
import Button from "../utils/Button.jsx";
import { useState } from "react";
import { forgotPassword } from "../services/auth.js";
import "../assets/PasswordUpdate.css"

function ForgotPassword() {

    const navigate = useNavigate();

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm();

    async function onSubmit(data) {
        try {
            setError("");
            setMessage("");

            const response = await forgotPassword(data);

            if (response.success) {
                setMessage(response.message);

                navigate("/verify-otp", {
                    state: {
                        email: data.email
                    }
                });
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        }
    }

    return (
        <div className="auth-container" id="forgot-password-container">

            <form className="auth-form" id="forgot-password-form" onSubmit={handleSubmit(onSubmit)}>

                <h2 id="forgot-password-title">Forgot Password?</h2>

                <p className="auth-description" id="forgot-password-description">
                    Enter your registered email address.
                    We will send you an OTP to reset your password.
                </p>

                <Input
                    label="Email"
                    type="email"
                    placeholder="Enter your email"
                    register={register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address"
                        }
                    })}
                    error={errors.email?.message}
                />

                {message && <p className="success-message" id="forgot-password-success">{message}</p>}

                {error && <p className="error-message" id="forgot-password-error">{error}</p>}

                <Button
                    text={isSubmitting ? "Sending OTP..." : "Send OTP"}
                    type="submit"
                    disabled={isSubmitting}
                />

                <p className="auth-footer" id="forgot-password-footer">
                    Remember your password?{" "}
                    <Link to="/login" id="forgot-password-login-link">Login</Link>
                </p>

            </form>

        </div>
    );
}

export default ForgotPassword;
