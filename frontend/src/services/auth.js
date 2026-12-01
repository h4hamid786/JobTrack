import api from "../api/axios.js";


const registerUser = async (userData) => {
    const res = await api.post("/auth/register", userData);
    return res;
}

const loginUser = async (userData) => {
    const res = await api.post("/auth/login", userData);
    return res;
}

const logoutUser = async () => {
    sessionStorage.removeItem("token");
}

const forgotPassword = async (data) => {
    const response = await api.post(
        "/auth/forgot-password",
        data
    );

    return response.data;
};

const verifyResetOTP = async (data) => {
    const response = await api.post(
        "/auth/verify-reset-otp",
        data
    );

    return response.data;
};

const resetPassword = async (data) => {
    const response = await api.post(
        "/auth/reset-password",
        data
    );

    return response.data;
};

export {
    registerUser,
    loginUser,
    logoutUser,
    forgotPassword,
    verifyResetOTP,
    resetPassword
}