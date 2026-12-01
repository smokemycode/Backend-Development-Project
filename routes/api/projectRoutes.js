// Project routes: every route needs a login and users only touch their own projects
import { Router } from "express";
import Project from "../../models/Project.js";
import { authMiddleware } from "../../utils/auth.js";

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

export default router;