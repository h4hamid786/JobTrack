import mongoose from "mongoose";
import Application from "../models/application.model.js";

const createApplication = async (req, res) => {
    try {
        const {
            companyName, jobTitle, jobType, location,
            jobLink, salary, status, appliedDate, notes
        } = req.body;
        if (!companyName || !jobTitle || !location || !jobLink) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }
        const applicationResponse = await Application.create({
            user: req.user.id,
            companyName,
            jobTitle,
            jobType,
            location,
            jobLink,
            salary,
            status,
            appliedDate,
            notes
        });

        return res.status(201).json({
            success: true,
            message: "Application created successfully",
            applicationResponse
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const getApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            user: req.user.id,
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Application fetched successfully",
            count : applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const getApplicationById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            })
        }

        const application = await Application.findOne({
            _id: id,
            user: req.user.id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            application
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


const updateApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            })
        }

        const allowedFields = [
            "companyName", "jobTitle", "jobType", "location",
            "jobLink", "salary", "status", "appliedDate", "notes"
        ];

        const updateData = {};

        allowedFields.forEach((field) => {
            if(req.body[field] !== undefined){
                updateData[field] = req.body[field];
            }
        });

        if(Object.keys(updateData).length === 0){
            return res.status(400).json({
                success : false,
                message : "Please provide atleast one field to update"
            });
        }

        const application = await Application.findOneAndUpdate(
            {
                _id: id,
                user: req.user.id
            },
            {$set : updateData},
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application updated successfully",
            application
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            })
        }

        const application = await Application.findOneAndDelete({
            _id: id,
            user: req.user.id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

export {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
}
