import mongoose from 'mongoose'
import dotenv from "dotenv"
dotenv.config();

let UsersData = ()=>{
    mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully!')
  })
  .catch((error) => {
    console.log('MongoDB Connection Failed:', error)
  })
}

export default UsersData
