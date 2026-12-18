import express from 'express'
import Users from './config/Schema/UsersSchema.mjs'
import  UsersData from './config/Database.mjs'
import { middleware1 } from './Middleware/middleware.mjs'
import cors from 'cors'
const app = express()
const port = 8001

app.use(cors())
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


app.post('/users', async (req, res) => {
  try {
    const newUser = await Users.create(req.body);

    res.status(201).json({
      message: "User created successfully!",
      data: newUser
    });

  } catch (error) {
    res.status(500).json({
      message: "Error creating user",
      error: error.message
    });
  }
});



app.listen(port, () => {
    console.log(`Server running on ${port}`)
})

