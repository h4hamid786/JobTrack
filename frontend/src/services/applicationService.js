import api from "../api/axios.js";

const getAllApplications = async () =>{
    const response = await api.get("/application");
    return response.data;
}

const singleApplication = async (id) =>{
    const response = await api.get(`/application/${id}`);
    return response.data;
}


const createApplication = async (data) =>{
    const response = await api.post("/application",data);
    return response.data;
}

const updateApplication = async (id,data) =>{
    const response = await api.patch(`/application/${id}`,data);
    return response.data;
}

const deleteApplication = async (id) =>{
    const response = await api.delete(`/application/${id}`);
    return response.data;
}

export { 
    getAllApplications, 
    singleApplication, 
    createApplication, 
    updateApplication, 
    deleteApplication
}
