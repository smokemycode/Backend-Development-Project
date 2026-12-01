// routes for signing up and logging in
import { Router } from "express";
import User from "../../models/User.js";
import { signToken } from "../../utils/auth.js";

const router = Router();

// POST /api/users/register: create a local (email + password) account
router.post("/register", async (req, res) => {
	try {
		// create the user in the database
		const user = await User.create(req.body);
		const token = signToken(user);
		res.status(201).json({
			token,
			user: { _id: user._id, username: user.username, email: user.email },
		});
	} catch (err) {
		res.status(400).json({ message: err.message });
	}
});

export default router;
