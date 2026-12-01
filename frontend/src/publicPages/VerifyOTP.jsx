import { useForm } from "react-hook-form";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useState } from "react";
import Input from "../utils/Input.jsx";
import Button from "../utils/Button.jsx";
import { verifyResetOTP } from "../services/auth.js";
import "../assets/PasswordUpdate.css"

function VerifyOTP() {

    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email;

    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm();

    async function onSubmit(data) {

        try {
            setError("");

            const response = await verifyResetOTP({
                email,
                otp: data.otp
            });

            if (response.success) {

                navigate("/reset-password", {
                    state: {
                        email,
                        otp: data.otp
                    }
                });

            }

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Invalid or expired OTP. Please try again."
            );

        }
    }

    if (!email) {
        return (
            <div className="auth-container" id="verify-otp-error-container">
                <h2 id="verify-otp-error-title">Email not found</h2>
                <Link to="/forgot-password" id="verify-otp-back-link">
                    Go back
                </Link>
            </div>
        );
    }

    return (
        <div className="auth-container" id="verify-otp-container">

            <form className="auth-form" id="verify-otp-form" onSubmit={handleSubmit(onSubmit)}>

                <h2 id="verify-otp-title">Verify OTP</h2>

                <p className="auth-description" id="verify-otp-description">
                    Enter the 6-digit OTP sent to your email:
                    <strong id="verify-otp-email"> {email}</strong>
                </p>

                <Input
                    label="OTP"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    register={register("otp", {
                        required: "OTP is required",
                        pattern: {
                            value: /^\d{6}$/,
                            message: "OTP must contain exactly 6 digits"
                        }
                    })}
                    error={errors.otp?.message}
                />

                {error && (
                    <p className="error-message" id="verify-otp-error">
                        {error}
                    </p>
                )}

                <Button
                    text={isSubmitting ? "Verifying..." : "Verify OTP"}
                    type="submit"
                    disabled={isSubmitting}
                />

                <p className="auth-footer" id="verify-otp-footer">
                    Didn't receive OTP?{" "}
                    <Link to="/forgot-password" id="verify-otp-retry-link">
                        Try again
                    </Link>
                </p>

            </form>

        </div>
    );
}

export default VerifyOTP;
