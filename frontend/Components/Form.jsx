import React from 'react'
import { useNavigate } from "react-router-dom";

const Form = () => {
    const nav = useNavigate()


    const fromSubmit = async(e)=>{
        e.preventDefault()

        const userdta = new FormData(e.target)
        const userinfo = Object.fromEntries(userdta.entries())
        console.log(userinfo)


  try {
    const response = await fetch('http://localhost:8001/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userinfo)
    });

    const result = await response.json();

    console.log(result);

if(result){
 console.log("okk")
 nav('/display')
}else{
    console.log("error")
}


  } catch (error) {
    console.log("Error:", error);
  }

    }
  return (
    
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          UserForm!
        </h2>

        <form onSubmit={fromSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name
            </label>

            <input
              type="text"
              placeholder="YourName"
              name='name'
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="youremail"
              name='email'
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
            Course
            </label>

            <input
              type="text"
              name='course'
              placeholder="yourCourse"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Age
            </label>

            <input
              type="number"
              placeholder="YourAge"
              name='age'
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          

          

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg 
            font-medium hover:bg-blue-700 transition"
          >
            Submit
          </button>

          
        </form>

      </div>
    </div>
  



  )
}

export default Form