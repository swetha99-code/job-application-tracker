
const JobApplication = require("../models/JobApplication");

// Get all applications
const getJobs = async (req, res) => {
    try {
        const jobs = await JobApplication.find().sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add application
const addJob = async (req, res) => {
    try {
        const job = await JobApplication.create(req.body);
        res.status(201).json(job);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update application
const updateJob = async (req, res) => {
    try {
        const job = await JobApplication.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.status(200).json(job);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete application
const deleteJob = async (req, res) => {
    try {
        const job = await JobApplication.findByIdAndDelete(req.params.id);

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.status(200).json({ message: "Job deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getJobs,
    addJob,
    updateJob,
    deleteJob
};
