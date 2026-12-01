// Project routes: every route needs a login and users only touch their own projects
import { Router } from "express";
import Project from "../../models/Project.js";
import { authMiddleware } from "../../utils/auth.js";
import Task from "../../models/Task.js";

const router = Router();

router.use(authMiddleware);

// POST /api/projects: create a new project
router.post('/', async (req, res) => {
    try {
        const project = await Project.create({ ...req.body, user: req.user._id });
        res.status(201).json(project);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET /api/projects: get all projects for the logged-in user
router.get('/', async (req, res) => {
    try {
        const projects = await Project.find({ user: req.user._id });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/projects/:id: get a single project by ID, only if it belongs to the logged-in user
router.get('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        if (!project.user.toString() !== req.user._id) {
            return res.status(403).json({ message: 'Not authorized to view this project' });
        }
        res.json(project);
    } catch (err) {
        res.status(400).json({ message: 'Invalid project ID' });
    }
});

// PUT /api/projects/:id: update a project by ID, only if it belongs to the logged-in user
router.put('/:id', async (req) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        if (project.user.toString() !== req.user._id) {
            return res.status(403).json({ message: 'Not authorized to update this project' });
        }
        const { name, description } = req.body;
        if (name !== undefined) project.name = name;
        if (description !== undefined) project.description = description;
        await project.save();
        res.json(project);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE /api/projects/:id: delete a project by ID, only if it belongs to the logged-in user
router.delete('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        if (project.user.toString() !== req.user._id) {
            return res.status(403).json({ message: 'Not authorized to delete this project' });
        }
        await Task.deleteMany({ project: project._id });
        await project.remove();
        res.json({ message: 'Project and its tasks deleted' });
    } catch (err) {
        res.status(400).json({ message: 'Invalid project ID' });
    }
});

export default router;