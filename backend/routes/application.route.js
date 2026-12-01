import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
} from "../controllers/application.controller.js";

const applicationRouter = express.Router();

applicationRouter.use(authMiddleware);

//Get all applications
applicationRouter.get("/",getApplications);

//Get single application
applicationRouter.get("/:id",getApplicationById);

//Create application
applicationRouter.post("/",createApplication);

//Update application
applicationRouter.patch("/:id",updateApplication);

//Delete application
applicationRouter.delete("/:id",deleteApplication);

export default applicationRouter;