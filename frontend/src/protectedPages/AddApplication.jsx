import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { createApplication } from "../services/applicationService";
import Input from "../utils/Input";
import Button from "../utils/Button";
import "../assets/AddUpdateForm.css";

function AddApplication() {
  const { register, handleSubmit, formState, reset } = useForm();
  const { errors } = formState;
  const navigate = useNavigate();

  async function handleForm(data) {
    try {
      console.log(data);
      const response = await createApplication(data);
      if (response.success) {
        alert("Application added successfully!");
        reset();
        navigate("/dashboard/all-application");
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to add application");
    }
  }

  return (
    <div className="add-application-container" id="add-application-page">
      <h1 className="add-application-title">Add New Application</h1>

      <form className="add-application-form" onSubmit={handleSubmit(handleForm)}>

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

        <div className="form-input job-type-input">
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
          placeholder="Enter job location"
          register={register("location", {
            required: "Location is required"
          })}
          error={errors.location?.message}
        />

        <Input
          label="Job Link"
          type="url"
          placeholder="Enter job application URL"
          register={register("jobLink", {
            required: "Job link is required"
          })}
          error={errors.jobLink?.message}
        />

        <Input
          label="Salary"
          placeholder="Enter salary (e.g. 45 LPA)"
          register={register("salary")}
          error={errors.salary?.message}
        />

        <div className="form-input application-status-input">
          <label>Status</label>
          <select
            className="application-select"
            {...register("status", {
              required: "Please select application status"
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

        <div className="form-input application-notes-input">
          <label>Notes</label>
          <textarea
            className="application-notes"
            placeholder="Enter additional notes"
            {...register("notes")}
          />
        </div>

        <Button
          text="Add Application"
          type="submit"
        />
      </form>
    </div>
  )
}

export default AddApplication
