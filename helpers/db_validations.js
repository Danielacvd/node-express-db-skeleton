import { User } from "../models/user.js"

export const correoExiste = async(correo='') => {
  const correoExiste = await User.findOne(correo)
  console.log(correoExiste)
}