import {Router} from 'express'
import { usersDelete, usersGet, usersPost, usersPut } from '../controllers/users.js'
import { check } from 'express-validator'
import { validateFields } from '../middlewares/validateFields.js'
import { correoExiste } from '../helpers/db_validations.js'

export const router = Router()

router.get(('/'), usersGet)
router.post(('/'), [
  check('correo', 'Correo Obligatorio express-validator').isEmail(),
  check('correo').custom(correoExiste),
  validateFields
],usersPost)
router.put(('/'), usersPut)
router.delete(('/'), usersDelete)