// Task model: belongs to a project and has a status
import mongoose from "mongoose";

const { Schema, model } = mongoose;

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    status: {
        type: String,
        enum: ['To Do', 'In Progress',
            'Done'],
        default: 'To Do',
    },
    project: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: true,
    },
}, { timestamps: true });

// Create and export the Task model
const Task = model('Task', taskSchema);

export default Task;