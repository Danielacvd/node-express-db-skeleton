import {Schema, model} from 'mongoose'

const UserSchema = Schema({
  nombre:{
    type: String,
    required: [true, 'Nombre obligatorio']
  },
  correo:{
    type: String,
    required: [true, 'Correo obligatorio']
  },
  password: {
    type: String,
    required: [true, 'Pass obligatorio']
  },
  estado: {
    type: Boolean,
    default: true
  },
  role: {
    type: String,
    required: [true, 'Role obligatorio'],
  }
})

UserSchema.methods.toJSON = function(){
  const {__v, password, ...usuario} = this.toObject()
  return usuario
}


export const User = model('User', UserSchema)