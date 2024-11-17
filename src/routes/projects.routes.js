import {Router} from 'express'
import {addNewProject, getProjects, getSingleProject, deleteProject, patchProject} from '../controllers/projects.controllers.js'
import {upload} from '../middlewares/multer.middleware.js'
import { verifyJWT } from '../middlewares/auth.middleware.js'

const router = Router()

router.route('/add').post(upload.array('images', 10) , verifyJWT, addNewProject)
router.route('/').get(getProjects)
router.route('/:id').get(getSingleProject)
router.route('/remove/:id').delete(verifyJWT ,deleteProject)
router.route('/project/:id').patch(verifyJWT ,patchProject)


export default router