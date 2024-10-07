import {Router} from 'express'
import {addNewProject, getProjects, getSingleProject, deleteProject, patchProject} from '../controllers/projects.controllers.js'
import {upload} from '../middlewares/multer.middleware.js'

const router = Router()

router.route('/add').post(upload.array('images', 10) ,addNewProject)
router.route('/').get(getProjects)
router.route('/:id').get(getSingleProject)
router.route('/remove/:id').delete(deleteProject)
router.route('/project/:id').patch(patchProject)


export default router