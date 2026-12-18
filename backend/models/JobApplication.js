
const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },
        role: {
            type: String,
            required: [true, "Job role is required"],
            trim: true
        },
        location: {
            type: String,
            default: "Not specified"
        },
        jobType: {
            type: String,
            enum: ["Full-time", "Internship", "Part-time"],
            default: "Full-time"
        },
        status: {
            type: String,
            enum: ["Applied", "Interview", "Selected", "Rejected"],
            default: "Applied"
        },
        appliedDate: {
            type: Date,
            default: Date.now
        },
        notes: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model(
    "JobApplication",
    jobApplicationSchema
);
