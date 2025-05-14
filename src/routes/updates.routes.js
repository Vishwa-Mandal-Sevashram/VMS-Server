import { Router } from "express";
import { upload } from '../middlewares/multer.middleware.js'
import { addNewUpdate, getSingleUpdate, getUpdates, deleteUpdate, patchUpdate } from "../controllers/updates.controllers.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router()

router.route('/add').post(verifyJWT ,addNewUpdate);
router.route('/').get(getUpdates)
router.route('/:id').get(getSingleUpdate)
router.route('/remove/:id').delete(verifyJWT, deleteUpdate)
router.route('/update/:id').patch(verifyJWT, patchUpdate)

export default router
