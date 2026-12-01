import { useForm } from "react-hook-form";
import Input from "../utils/Input.jsx"
import Button from "../utils/Button.jsx"
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/auth.js";
import "../assets/form.css"

function Register() {

    const navigate = useNavigate();

    const { register, handleSubmit, formState } = useForm();
    const { errors } = formState;

    async function handleRegister(data) {
        try {

            const response = await registerUser(data);
            const result = response.data;

            if(result.success){
                console.log(result);
                alert("User registered successfully");
                navigate("/login");
            }
            
        } catch (error) {
            console.log(error.response?.data?.message || error.message);
        }
    }

    return (
        <div className="auth-page" id="register-page">
            <div className="auth-card register-card">
                <div className="auth-header">
                    <h1 className="auth-title">Create Your Account</h1>
                    <p className="auth-description">Register to your Job Application Tracker</p>
                </div>

                <form className="auth-form register-form" id="register-form" onSubmit={handleSubmit(handleRegister)} >
                    <Input
                        label="Name"
                        type="text"
                        placeholder="Enter your name"
                        register={register("name", {
                            required: "Name is required",
                            minLength: {
                                value: 3,
                                message: "Enter a valid name"
                            }
                        })}
                        error={errors.name?.message}
                    />
                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        register={register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^\S+@\S+\.\S+$/,
                                message: "Enter a valid email"
                            }
                        })}
                        error={errors.email?.message}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        register={register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters"
                            }
                        })}
                        error={errors.password?.message}
                    />
                    <Button
                        type="submit"
                        text="Register"
                    />
                </form>

                <p className="auth-switch-text">
                    Already have an account?{" "}
                    <Link className="auth-link" to="/login">Login</Link>
                </p>
            </div>
        </div>
    )
}

export default Register
