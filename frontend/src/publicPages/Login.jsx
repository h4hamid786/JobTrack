import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import Input from "../utils/Input.jsx"
import Button from "../utils/Button.jsx"
import { loginUser } from "../services/auth.js";
import { UserContext } from "../context/AuthProvider.jsx";
import { useContext } from "react";
import "../assets/form.css"

function Login() {
    const navigate = useNavigate();
    const { register, handleSubmit, formState } = useForm();
    const { errors } = formState;
    const {setUser} = useContext(UserContext);

    async function handleLogin(data) {
        try {
            const response = await loginUser(data);
            const result = response.data;
            if(result.success){
                console.log(result);
                setUser(result.userinfo);
                sessionStorage.setItem("token",result.token);
                navigate("/dashboard",{replace : true});
            }
            
        } catch (error) {
            console.log(error.response?.data?.message || error.message);
        }
    }

    return (
        <div className="auth-page" id="login-page">
            <div className="auth-card login-card">
                <div className="auth-header">
                    <h1 className="auth-title">Welcome Back!</h1>
                    <p className="auth-description">Login to your Job Application Tracker account</p>
                </div>

                <form className="auth-form login-form" id="login-form" onSubmit={handleSubmit(handleLogin)} >
                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        register={register("email", {
                            required: "Email is required"
                        })}
                        error={errors.email?.message}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        register={register("password", {
                            required: "Password is required"
                        })}
                        error={errors.password?.message}
                    />
                    <Button
                        type="submit"
                        text="Login"
                    />
                </form>
                <Link to="/forgot-password">Forgot Password</Link>
                <p className="auth-switch-text">
                    Don't have an account?{" "}
                    <Link className="auth-link" to="/register">Register</Link>
                </p>
            </div>
        </div>
    )
}

export default Login
