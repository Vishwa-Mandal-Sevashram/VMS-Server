import {Router} from 'express'
import { upload } from '../middlewares/multer.middleware.js'
import { addNewEvent, getEvents, getSingleEvent, deleteEvent, patchEvent } from '../controllers/events.controllers.js'
import { verifyJWT } from '../middlewares/auth.middleware.js'

const router = Router()

router.route('/add').post(verifyJWT, addNewEvent)
router.route('/').get(getEvents)
router.route('/:id').get(getSingleEvent)
router.route('/remove/:id').delete(verifyJWT, deleteEvent)
router.route('/event/:id').patch(verifyJWT,patchEvent)

export default router

