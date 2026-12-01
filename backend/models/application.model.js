import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    companyName: {
        type: String,
        required: true,
        trim: true
    },
    jobTitle: {
        type: String,
        required: true,
        trim: true
    },
    jobType: {
        type: String,
        enum: ["Full-time", "Part-time", "Internship", "Contract", "Freelance", "Remote"],
        default: "Full-time"
    },
    location: {
        type: String,
        required: true,
        trim: true
    },
    jobLink: {
        type: String,
        required: true
    },
    salary: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["Applied", "Interview", "Selected", "Rejected", "Offer"],
        default: "Applied"
    },
    appliedDate: {
        type: Date,
        default: Date.now
    },
    notes: {
        type: String,
        default: ""
    },
},
    { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;