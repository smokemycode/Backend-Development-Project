// Blueprint for a  project object
import mongoose from "mongoose";

const { Schema, model } = mongoose;

const projectSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, { timestamps: true });

// Create and export the Project model
const Project = model("Project", projectSchema);

export default Project;