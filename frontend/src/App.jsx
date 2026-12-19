import Form from '../Components/Form'
import { Route,Routes } from "react-router-dom";
import React from 'react'
import "./App.css"
import Display from '../Components/Display'

export const App = () => {
  return (
   <>
  
<Routes>
  <Route path='/' element={<Form/>}/>
  <Route path='/display' element={<Display/>}/>
</Routes>

   </>
  )
}


export default App
