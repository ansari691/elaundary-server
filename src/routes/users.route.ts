import { Router } from 'express';
import usersController from '../controllers/users.controller';
import { prismaDB } from '../config/db';

const router = Router();

// router.get(`/`, usersController.getUsers);
// router.get(`/:id`, usersController.getUserById);
// router.post(`/`, usersController.createUser);
// router.put(`/:id`, usersController.updateUser);
// router.delete(`/:id`, usersController.deleteUser);

router.post('/', async (req, res) => {
    const user = await prismaDB.user.create({
        data: req.body
    });
    return res.json(user);
});

router.get('/', async (req, res) => {
  const users = await prismaDB.user.findMany();
  return res.json(users);
});

router.get('/:id', async (req, res) => {
    const user = await prismaDB.user.findUnique({
        where: { id: Number(req.params.id) }
    });
    if(!user){
        return res.status(404).json({ message: 'User not found' });
    }
    return res.json(user);
});

router.put('/:id', async (req, res) => { 
    const user = await prismaDB.user.update({
        where: {
            id: Number(req.params.id)
        },
        data: req.body
    });
    return res.json(user);
});

router.delete('/:id', async (req, res) => {
    const user = await prismaDB.user.delete({
        where: {
            id: Number(req.params.id)
        }
    });
    return res.json(user);
});

export default router;