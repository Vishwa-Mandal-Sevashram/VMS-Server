import {Router} from 'express'
import { upload } from '../middlewares/multer.middleware.js'
import {subscribe, getSubscribers} from '../controllers/subscribers.controllers.js'

const router = Router()

router.route('/').get(getSubscribers)
router.route('/subscribe').post(subscribe)

export default router