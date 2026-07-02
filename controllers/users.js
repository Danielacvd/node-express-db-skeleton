import {response, request} from 'express'
import { User } from '../models/user.js'
import bcrypt from 'bcryptjs'


export const usersGet = (req = request, res = response) => {
  // take req.query, add default values



  res.json({
    msg: 'Get users - Not Full implemented',
  })
}


export const usersPost = async (req = request, res = response) => {
  // take req.body
  /*
    Body like this
    {
      "nombre": "Dan",
      "correo": "1@1.cl",
      "password": "123456",
      "role": "USER_ROLE"
      
    }
  */

  const data = req.body

  const usuario = new Usuario(data)
  const salt = bcrypt.genSaltSync()
  usuario.password = bcrypt.hashSync(usuario.password, salt)
  await usuario.save()


  res.json({
    msg: 'Post users - Not Full implemented',
    usuario
  })
}

export const usersPut = (req = request, res = response) => {
  // take req.params, add default values
  // take req.body, add default values

  res.json({
    msg: 'Put users - Not Full implemented',
  })
}

export const usersDelete = (req = request, res = response) => {
  // take req.params, add default values
  

  res.json({
    msg: 'Delete users - Not Full implemented',
  })
}