import { Router } from 'express';
import {
	createUser as storeCreateUser,
	deleteUser as storeDeleteUser,
	findUser as storeFindUser,
	listUsers as storeListUsers,
	updateUser as storeUpdateUser
} from '../store/usersStore';

type User = {
	id: number;
	firstName: string;
	lastName: string;
	age: number;
};

const router = Router();

// GET /users - list all users
router.get('/', async (_req, res) => {
	res.json(storeListUsers());
});

// GET /users/:id - find a single user
router.get('/:id', async (req, res) => {
	const { id } = req.params;
	if (Number.isNaN(Number(id))) {
		return res.status(400).json({ message: 'Invalid id' });
	}
	const user = storeFindUser(Number(id));
	if (!user) {
		return res.status(404).json({ message: 'User not found' });
	}
	res.json(user);
});

// POST /users - create a new user
router.post('/', async (req, res) => {
	const { firstName, lastName, age } = req.body ?? {};
	if (!firstName || !lastName || typeof age !== 'number') {
		return res.status(400).json({ message: 'firstName, lastName, and age are required' });
	}
	if (age < 0) {
		return res.status(400).json({ message: 'age must be >= 0' });
	}
	const user = storeCreateUser({ firstName, lastName, age });
	res.status(201).json(user);
});

// PUT /users/:id - update an existing user
router.put('/:id', async (req, res) => {
	const { id } = req.params;
	if (Number.isNaN(Number(id))) {
		return res.status(400).json({ message: 'Invalid id' });
	}
	const { firstName, lastName, age } = req.body ?? {};
	if (!firstName || !lastName || typeof age !== 'number') {
		return res.status(400).json({ message: 'firstName, lastName, and age are required' });
	}
	if (age < 0) {
		return res.status(400).json({ message: 'age must be >= 0' });
	}
	const user = storeUpdateUser(Number(id), { firstName, lastName, age });
	if (!user) {
		return res.status(404).json({ message: 'User not found' });
	}
	res.json(user);
});

// DELETE /users/:id - remove a user
router.delete('/:id', async (req, res) => {
	const { id } = req.params;
	if (Number.isNaN(Number(id))) {
		return res.status(400).json({ message: 'Invalid id' });
	}
	const deleted = storeDeleteUser(Number(id));
	if (!deleted) {
		return res.status(404).json({ message: 'User not found' });
	}
	res.status(204).send();
});

export default router;


