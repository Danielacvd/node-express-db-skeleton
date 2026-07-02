import express from 'express'
import dotenv from 'dotenv'
import { router } from '../routes/usuarios.js'
import cors from 'cors'
import { dbConnection } from '../database/config.js'
dotenv.config()


export class Server {
  constructor(){
    this.app = express()
    this.port = process.env.PORT

    // If i need more path routes add here the string, and use on routes function
    this.usersPath = '/api/usuarios'

    this.conectarDB()
    this.middlewares()

    this.routes()
  }

  middlewares(){
    this.app.use(express.json())
    this.app.use(cors())
  }

  async conectarDB(){
    await dbConnection()
  }

  routes(){
    this.app.use(this.usersPath, router)
  }

  listen(){
    this.app.listen(this.port, () => {
      console.log(`Server up on port ${this.port}`)
    })
  }
}