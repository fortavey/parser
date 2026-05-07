import { Router } from 'express'
import googlePlayRequest from '../controllers/googlePlayRequest.js'
const router = new Router()

router.post('/googlePlayRequest', googlePlayRequest)

export default router