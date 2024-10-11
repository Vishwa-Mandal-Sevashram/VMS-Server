import {Router} from 'express'
import { upload } from '../middlewares/multer.middleware.js'
import { getContacts, message } from '../controllers/contact.controllers.js'


const router = Router()

router.route('/message').post(message)
router.route('/').get(getContacts)

export default router