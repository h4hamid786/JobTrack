import { useState, useEffect } from "react";
import {
    deleteApplication,
    getAllApplications
} from "../services/applicationService.js";

import { useNavigate } from "react-router-dom";
import Filter from "./Filter.jsx";
import "../assets/ApplicationTable.css";

function AllApplication() {
    const [currentPage, setCurrentPage] = useState(1);
    const [applicationsPerPage] = useState(5);

    const navigate = useNavigate();

    const [application, setApplication] = useState([]);

    // Filter states
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [jobType, setJobType] = useState("All");
    const [location, setLocation] = useState("All");

    async function fetchData() {
        try {
            const response = await getAllApplications();

            if (response.success) {
                setApplication(response.applications);
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    async function handleDelete(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this record"
        );

        if (!confirmDelete) return;

        try {
            const response = await deleteApplication(id);

            if (response.success) {
                alert("Application deleted successfully");
                fetchData();
            }

        } catch (error) {
            console.log(error);
            alert("Failed to delete application");
        }
    }

    // Get unique filter options from applications
    const statuses = [...new Set(
        application.map(item => item.status).filter(Boolean)
    )];

    const jobTypes = [...new Set(
        application.map(item => item.jobType).filter(Boolean)
    )];

    const locations = [...new Set(
        application.map(item => item.location).filter(Boolean)
    )];

    // Apply filters
    const filteredApplications = application.filter((item) => {

        const matchesSearch =
            (item.companyName || "").toLowerCase().includes(search.toLowerCase()) ||
            (item.jobTitle || "").toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            status === "All" || item.status === status;

        const matchesJobType =
            jobType === "All" || item.jobType === jobType;

        const matchesLocation =
            location === "All" || item.location === location;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesJobType &&
            matchesLocation
        );
    });

    // Clear all filters
    function clearFilters() {
        setSearch("");
        setStatus("All");
        setJobType("All");
        setLocation("All");
    }

    const totalPages = Math.ceil(
        filteredApplications.length / applicationsPerPage
    );

    const lastIndex = currentPage * applicationsPerPage;
    const firstIndex = lastIndex - applicationsPerPage;

    const currentApplications = filteredApplications.slice(
        firstIndex,
        lastIndex
    );
    useEffect(() => {
        setCurrentPage(1);
    }, [search, status, jobType, location]);

    return (
        <div className="all-application-container" id="all-application-page">

            <div className="all-application-header">

                <h1 className="all-application-title">
                    All Applications
                </h1>

                <h3 className="total-applications">
                    Showing {currentApplications.length} applications
                    out of {filteredApplications.length} filtered results
                </h3>

            </div>

            {/* Filter Component */}
            <Filter
                search={search}
                setSearch={setSearch}
                status={status}
                setStatus={setStatus}
                jobType={jobType}
                setJobType={setJobType}
                location={location}
                setLocation={setLocation}
                statuses={statuses}
                jobTypes={jobTypes}
                locations={locations}
                clearFilters={clearFilters}
            />

            <p className="filtered-count">
                Showing {filteredApplications.length} of {application.length} applications
            </p>

            <div className="application-table-wrapper">

                <table className="application-table">

                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Job Title</th>
                            <th>Job Type</th>
                            <th>Location</th>
                            <th>Applied Date</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {currentApplications.length > 0 ? (

                            currentApplications.map((item) => (

                                <tr key={item._id}>

                                    <td className="application-company">
                                        {item.companyName}
                                    </td>

                                    <td>{item.jobTitle}</td>

                                    <td>{item.jobType}</td>

                                    <td>{item.location}</td>

                                    <td className="application-date">
                                        {new Date(item.appliedDate).toLocaleDateString("en-GB")}
                                    </td>

                                    <td className="application-status">
                                        {item.status}
                                    </td>

                                    <td className="application-actions">

                                        <button
                                            className="delete-application-btn"
                                            onClick={() => handleDelete(item._id)}
                                        >
                                            Delete
                                        </button>

                                        <button
                                            className="edit-application-btn"
                                            onClick={() =>
                                                navigate(`/dashboard/update-application/${item._id}`)
                                            }
                                        >
                                            Edit
                                        </button>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td
                                    className="no-record-found"
                                    colSpan="7"
                                    style={{ textAlign: "center" }}
                                >
                                    No Record Found
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>
                <div className="pagination">

                    <button
                        disabled={currentPage === 1 || totalPages === 0}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
                    </span>

                    <button
                        disabled={currentPage >= totalPages || totalPages === 0}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                    >
                        Next
                    </button>

                </div>

            </div>

        </div>
    );
}

export default AllApplication;
