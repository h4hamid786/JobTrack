import { useForm } from "react-hook-form";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useState } from "react";
import Input from "../utils/Input.jsx";
import Button from "../utils/Button.jsx";
import { resetPassword } from "../services/auth.js";
import "../assets/PasswordUpdate.css"

function ResetPassword() {

    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email;
    const otp = location.state?.otp;

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting }
    } = useForm();

    const password = watch("newPassword");

    async function onSubmit(data) {

        try {
            setError("");
            setMessage("");

            const response = await resetPassword({
                email,
                otp,
                newPassword: data.newPassword
            });

            if (response.success) {
                setMessage(response.message || "Password reset successfully.");

                navigate("/login", {
                    replace: true,
                    state: {
                        message: "Password reset successfully. Please login."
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

    if (!email || !otp) {
        return (
            <div className="auth-container" id="reset-password-error-container">
                <h2 id="reset-password-error-title">Invalid Reset Request</h2>
                <p id="reset-password-error-description">Please verify your OTP first.</p>

                <Link to="/forgot-password" id="reset-password-forgot-link">
                    Forgot Password
                </Link>
            </div>
        );
    }

    return (
        <div className="auth-container" id="reset-password-container">

            <form className="auth-form" id="reset-password-form" onSubmit={handleSubmit(onSubmit)}>

                <h2 id="reset-password-title">Reset Password</h2>

                <p className="auth-description" id="reset-password-description">
                    Enter your new password below.
                </p>

                <Input
                    label="New Password"
                    type="password"
                    placeholder="Enter new password"
                    register={register("newPassword", {
                        required: "New password is required",
                        minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters"
                        }
                    })}
                    error={errors.newPassword?.message}
                />

                <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm new password"
                    register={register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: value =>
                            value === password ||
                            "Passwords do not match"
                    })}
                    error={errors.confirmPassword?.message}
                />

                {error && (
                    <p className="error-message" id="reset-password-error">
                        {error}
                    </p>
                )}

                {message && (
                    <p className="success-message" id="reset-password-success">
                        {message}
                    </p>
                )}

                <Button
                    text={isSubmitting ? "Resetting..." : "Reset Password"}
                    type="submit"
                    disabled={isSubmitting}
                />

            </form>

        </div>
    );
}

export default ResetPassword;
