
import  express from 'express';
import verifyJWT from '../middleware/auth.js';
import { getProfile } from '../controller/profileController.js';

let profileRoutes = express.Router();

profileRoutes.get('/getprofile', verifyJWT, getProfile)

export default profileRoutes;