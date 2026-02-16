import express from 'express'
import { test, deleteMe, getMe, updateMe } from '../controllers/user.controller'
import { requireAuth } from '../middleware/auth'
import { changePassword } from '../controllers/user.controller'
const router = express.Router()

router.get('/test', test)
router.delete('/me' , requireAuth, deleteMe)
router.get('/getme', requireAuth, getMe)
router.patch('/editme', requireAuth, updateMe)

router.post('/change-password', requireAuth, changePassword)
export default router
