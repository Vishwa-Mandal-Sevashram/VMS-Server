import { Router } from "express";
import { upload } from '../middlewares/multer.middleware.js'
import { addNewUpdate } from "../controllers/updates.controllers.js";

const router = Router()

router.route('/add').post(upload.array('images', 10) ,addNewUpdate);

export default router