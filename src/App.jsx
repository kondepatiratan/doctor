import React from 'react'
import  AddDoctor from './components/AddDoctor'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Patients from './components/patients'

function App() {
  return (
     <div>
       <Navbar/>
       {/* <AddDoctor/>
       <Home/> */}
       <Patients/>
     </div>
      
  )
}
export default App