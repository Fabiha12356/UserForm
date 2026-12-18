import mongoose from "mongoose";


const Schema = new mongoose.Schema({
 name : String,
 email : String,
 course : String,
 age : Number
});

const Users = mongoose.model("users" , Schema);

export default Users