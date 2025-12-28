import { useState } from 'react'
import React from 'react'
import Home from './Components/Home'
import Login from './Components/Login'
import PageNotFound from './Components/PageNotFound'
import { Routes,Route } from 'react-router-dom'
import ProtectedRoute from './Components/ProtectedRoute'



function App() {
  
   const [isLoggedIn, setIsLoggedIn] = useState(false);
   

  return (
    <>
      
     <Routes>
        
        <Route path="/" element={<ProtectedRoute>
           <Home></Home>
        </ProtectedRoute>}></Route>

        <Route path="/:chatid" element={<ProtectedRoute><Home></Home></ProtectedRoute>}>
        </Route>

        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="*" element={<PageNotFound></PageNotFound>}></Route>
      </Routes>
    
    </>
  )
}

export default App
