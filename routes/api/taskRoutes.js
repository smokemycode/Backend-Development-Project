// Task routes: tasks belong to projects, so we always check who owns the project
import { Router } from "express";
import Task from "../../models/Task.js";
import Project from "../../models/Project.js";
import { authMiddleware } from "../../utils/auth.js";

const router = Router();

// Helper function to check if the logged-in user owns the project
const checkProjectOwner = async (projectId, userId) => {
    const project = await Project.findById(projectId);
    if (!project) return { status: 404, message: 'Project not found' };
    if (project.user.toString() !== userId) return { status: 403, message: 'Not authorized for this project' };
    return { project };
};

// POST /api/projects: create a new task for a project, only if the logged-in user owns the project
router.post('/projects/:projectId/tasks', authMiddleware, async (req, res) => {
    try {
        const check = await checkProjectOwner(req.params.projectId, req.user._id);
        if (check.status) return res.status(check.status).json({ message: check.message });
        const { title, description, status } = req.body;
        const task = await Task.create({ title, description, status, project: check.project._id });
        res.status(201).json(task);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET /api/projects/:projectId/tasks: get all tasks for a project, only if the logged-in user owns the project
router.get('/projects/:projectId/tasks', authMiddleware, async (req, res) => {
    try {
        const check = await checkProjectOwner(req.params.projectId, req.user._id);
        if (check.status) return res.status(check.status).json({ message: check.message });
        const tasks = await Task.find({ project: check.project._id });
        res.json(tasks);
    } catch (err) {
        res.status(400).json({ message: 'Invalid project ID' });
    }
});

// PUT /api/tasks/:id: update a task by ID, only if the logged-in user owns the project it belongs to
router.put('/tasks/:taskId', authMiddleware, async (req, res) => {
    try {
        const task = await Task.findById(req.params.taskId);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        const check = await checkProjectOwner(task.project, req.user._id);
        if (check.status) return res.status(check.status).json({ message: check.message });
        const { title, description, status } = req.body;
        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (status !== undefined) task.status = status;
        await task.save();
        res.json(task);
    } catch (err) {
        res.status(400).json({ message: err.message }); 
    }
});

// DELETE /api/tasks/:id: delete a task by ID, only if the logged-in user owns the project it belongs to
router.delete('/tasks/:taskId', authMiddleware, async (req, res) => {
    try {
        const task = await Task.findById(req.params.taskId);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        const check = await checkProjectOwner(task.project, req.user._id);
        if (check.status) return res.status(check.status).json({ message: check.message });
        await task.deleteOne();
        res.json({ message: 'Task deleted' });
    } catch (err) {
        res.status(400).json({ message: 'Invalid task ID' });
    }
});

export default router;