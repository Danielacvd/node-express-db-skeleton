import mongoose from 'mongoose'

export const dbConnection = async () => {
  try {

    await mongoose.connect(process.env.MONGODB_CNN)
    console.log('Db up')
  } catch (e) {
    console.log(e)
    throw new Error('Error levantando DB')
  }
}