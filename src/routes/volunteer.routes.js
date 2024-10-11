import {Router} from 'express'
import { upload } from '../middlewares/multer.middleware.js'
import { addVolunteer, getVolunteers } from '../controllers/volunteers.controllers.js'

const router = Router()

router.route('/').get(getVolunteers)
router.route('/add').post(addVolunteer)

export default router