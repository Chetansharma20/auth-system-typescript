 import express from 'express';
import { fetchUsers, login, logout, refreshToken, register } from '../controller/userController.js';
import verifyJWT, { allowedRoles } from '../middleware/auth.js';


let userRoutes = express.Router();

userRoutes.post('/register', register)
userRoutes.get('/getusers', verifyJWT, allowedRoles(['admin']), fetchUsers) 
userRoutes.post('/login', login)  
userRoutes.post('/refresh', refreshToken)
userRoutes.post('/logout', logout) 
export default userRoutes;