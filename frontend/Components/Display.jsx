import React, { useEffect,useState } from 'react'
import axios from 'axios';

const Display = () => {

    let[getuser,setGetUser] = useState([])

 useEffect(()=>{

async function GetUsers(params) {
   try {
        const response = await axios.get('http://localhost:8001/users');
        console.log(response.data);

        setGetUser(response.data.data)


      } catch (error) {
    console.log("Error:", error);
  }
}
GetUsers()
 },[])

const editBtn = async(item)=>{
    console.log("editBtn");
    console.log(item);
      //sweets alerts :-
  const { value: formValues } = await Swal.fire({
  title: "Multiple inputs",
  html: `
    <input id="swal-input1" class="swal2-input" placeholder="Name" value="${item.name}">
    <input id="swal-input2" class="swal2-input" placeholder="Course" value="${item.course}">
    <input id="swal-input3" class="swal2-input" placeholder="Age" value="${item.age}">
    <input id="swal-input4" class="swal2-input" placeholder="Email" value="${item.email}">
  `,
  focusConfirm: false,
    preConfirm: () => {
    return [document.getElementById("swal-input1").value,
       document.getElementById("swal-input2").value,
       document.getElementById("swal-input3").value,
       document.getElementById("swal-input4").value
    ];
  }
}
);
console.log(formValues);
const updateDta ={
   name: formValues[0],
 course: formValues[1],
  age: formValues[2],
  email: formValues[3],
}
console.log(updateDta)

if(!formValues){
return;
}


if(updateDta){
    try{
    const response = await axios.put(
      `http://localhost:8001/users/${item._id}`,
      updateDta
    );
    console.log(response.data)
    if(response.data){
        window.location.reload()
    }

}catch(error){
    console.log(error)
}
}else{
    console.log("update error")
    return;
}






}


const deleteBtn =async (item)=>{
    console.log("delte")
    console.log(item)

try{
const response = await axios.delete(
     `http://localhost:8001/users/${item._id}`
)
console.log(response)
if(response){
    window.location.reload()
}

}catch(error){
    console.log(error)
}

}

  return (
    

<div className="min-h-screen bg-gray-50 p-6">

  <div className="max-w-6xl mx-auto">

    <h1 className="text-2xl font-bold text-[#142d4e] mb-6">
      All Users
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

      {getuser.map((item) => (

        <div
          key={item._id}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
        >

          <h2 className="text-xl font-bold text-[#142d4e] mb-4">
            User Details
          </h2>

          <div className="space-y-3 text-gray-600">

            <p><span className="font-semibold text-[#142d4e]">Name:</span> {item.name}</p>

            <p><span className="font-semibold text-[#142d4e]">Email:</span> {item.email}</p>

            <p><span className="font-semibold text-[#142d4e]">Course:</span> {item.course}</p>

            <p><span className="font-semibold text-[#142d4e]">Age:</span> {item.age}</p>

          </div>

          <div className="flex gap-3 mt-6">

            <button onClick={() => editBtn(item)} className="flex-1 bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition">
              Edit
            </button>

            <button onClick={()=> deleteBtn(item)} className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-2.5 rounded-lg transition">
              Delete
            </button>

          </div>

        </div>

      ))}

    </div>

  </div>

</div>

)

}

export default Display