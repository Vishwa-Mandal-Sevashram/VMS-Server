import {Router} from 'express'
import { upload } from '../middlewares/multer.middleware'
import { addNewEvent } from '../controllers/events.controllers'

const router = Router()

router.route('/add').post(upload.array("images", 10), addNewEvent)
router.route('/').get(getEvents)
router.route('/:id').get(getSingleEvent)

export default router

