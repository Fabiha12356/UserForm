import express from 'express'
import Users from './config/Schema/UsersSchema.mjs'
import  UsersData from './config/Database.mjs'
import { middleware1 } from './Middleware/middleware.mjs'
const app = express()
const port = 8001
app.use(express.json())



app.get('/users', middleware1, (req, res) => {
   console.log("okkk!")
    res.status(200).json({
        message : "Done",
    })

})

const connect = async()=>{
    await UsersData()
}
connect()



app.listen(port, () => {
    console.log(`Server running on ${port}`)
})
