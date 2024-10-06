import {Router} from 'express'
import { upload } from '../middlewares/multer.middleware.js'
import { addNewEvent, getEvents, getSingleEvent } from '../controllers/events.controllers.js'

const router = Router()

router.route('/add').post(upload.array("images", 10), addNewEvent)
router.route('/').get(getEvents)
router.route('/:id').get(getSingleEvent)

export default router

