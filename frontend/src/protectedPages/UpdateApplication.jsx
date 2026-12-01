import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import "../assets/AddUpdateForm.css";

import { singleApplication,
        updateApplication
} from "../services/applicationService.js";

import Input from "../utils/Input.jsx";
import Button from "../utils/Button.jsx";

function UpdateApplication() {

    const { id } = useParams();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm();

    // Fetch existing application details
    async function fetchApplication() {
        try {
            const response = await singleApplication(id);

            if (response.success) {
                const data = response.application;

                reset({
                    companyName: data.companyName,
                    jobTitle: data.jobTitle,
                    jobType: data.jobType,
                    location: data.location,
                    jobLink: data.jobLink,
                    salary: data.salary,
                    status: data.status,
                    appliedDate: data.appliedDate
                        ? new Date(data.appliedDate)
                            .toISOString().split("T")[0]
                        : "",
                    notes: data.notes
                });
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchApplication();
    }, [id]);

    // Update application
    async function onSubmit(data) {
        try {
            const response = await updateApplication(id, data);

            if (response.success) {
                alert("Application updated successfully!");
                navigate("/dashboard/all-application");
            }

        } catch (error) {
            console.log(error);
            alert(
                error.response?.data?.message ||
                "Failed to update application"
            );
        }
    }

    return (
        <div className="update-application-container" id="update-application-page">
            <h1 className="update-application-title">Update Application</h1>

            <form className="update-application-form" onSubmit={handleSubmit(onSubmit)}>

                <Input
                    label="Company Name"
                    placeholder="Enter company name"
                    register={register("companyName", {
                        required: "Company name is required"
                    })}
                    error={errors.companyName?.message}
                />

                <Input
                    label="Job Title"
                    placeholder="Enter job title"
                    register={register("jobTitle", {
                        required: "Job title is required"
                    })}
                    error={errors.jobTitle?.message}
                />

                <div className="form-input update-job-type">
                    <label>Job Type</label>

                    <select
                        className="application-select"
                        {...register("jobType", {
                            required: "Please select job type"
                        })}
                    >
                        <option value="">Select Job Type</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Internship">Internship</option>
                        <option value="Contract">Contract</option>
                        <option value="Remote">Remote</option>
                        <option value="Freelance">Freelance</option>
                    </select>

                    {errors.jobType && (
                        <p id="error-message">
                            {errors.jobType.message}
                        </p>
                    )}
                </div>

                <Input
                    label="Location"
                    placeholder="Enter location"
                    register={register("location", {
                        required: "Location is required"
                    })}
                    error={errors.location?.message}
                />

                <Input
                    label="Job Link"
                    type="url"
                    placeholder="Enter job link"
                    register={register("jobLink", {
                        required: "Job link is required"
                    })}
                    error={errors.jobLink?.message}
                />

                <Input
                    label="Salary"
                    placeholder="Enter salary"
                    register={register("salary")}
                    error={errors.salary?.message}
                />

                <div className="form-input update-status">
                    <label>Status</label>

                    <select
                        className="application-select"
                        {...register("status", {
                            required: "Please select status"
                        })}
                    >
                        <option value="">Select Status</option>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Offer">Offer</option>
                    </select>

                    {errors.status && (
                        <p id="error-message">
                            {errors.status.message}
                        </p>
                    )}
                </div>

                <Input
                    label="Applied Date"
                    type="date"
                    register={register("appliedDate", {
                        required: "Applied date is required"
                    })}
                    error={errors.appliedDate?.message}
                />

                <div className="form-input update-notes">
                    <label>Notes</label>

                    <textarea
                        className="application-notes"
                        placeholder="Enter additional notes"
                        {...register("notes")}
                    />
                </div>

                <div className="update-application-buttons">
                    <Button
                        text="Update Application"
                        type="submit"
                    />

                    <Button
                        text="Cancel"
                        handleClick={() => navigate("/dashboard/all-application")}
                    />
                </div>

            </form>
        </div>
    );
}

export default UpdateApplication;
