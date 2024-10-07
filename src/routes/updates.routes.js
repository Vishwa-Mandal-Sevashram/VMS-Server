import { Router } from "express";
import { upload } from '../middlewares/multer.middleware.js'
import { addNewUpdate, getSingleUpdate, getUpdates, deleteUpdate, patchUpdate } from "../controllers/updates.controllers.js";

const router = Router()

router.route('/add').post(upload.array('images', 10) ,addNewUpdate);
router.route('/').get(getUpdates)
router.route('/:id').get(getSingleUpdate)
router.route('/remove/:id').delete(deleteUpdate)
router.route('/update/:id').patch(patchUpdate)

export default router
