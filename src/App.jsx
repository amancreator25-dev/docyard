import React from 'react'
import './App.css'
import {useDispatch} from 'react-redux'
import { useState,useEffect } from 'react'
import authService from './appwrite/auth'
import { Header,Footer } from './components/Index'
import { login,logout } from './store/authSlice'
import { Outlet } from 'react-router-dom'
import bgImage from "./assets/BgImage.jpg"

function App() {

  const [loading,setLoading]=useState(true)

  const dispatch=useDispatch()

  useEffect(()=>{
    authService.getCurrentUser()
      .then((userData)=>{
        if(userData){
          dispatch(login({userData}))
        }else{
          dispatch(logout())
        }
      })

      .finally(()=>
        setLoading(false)
      )

  },[])

   if(loading){
        return(
          <div className="flex items-center justify-center h-screen">
            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )
      }else
        {
          return(
            <div className="h-[200%] bg-[#F5E6D3] flex flex-wrap content-between " >
              <div className="w-full block">
                <Header/>
                  <main>
                    <Outlet/>
                  </main>
                <Footer/>
              </div>
            </div>
          )
        }

}

export default App


/* Gradient using tailwindcss:=>
<div class="bg-gradient-to-r from-indigo-500 from-10% via-sky-500 via-30% to-emerald-500 to-90% "></div>
*/