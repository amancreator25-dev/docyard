import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'

function Logoutbtn() {

  const dispatch=useDispatch()

  const logoutHandler= () =>{
      authService.logout().then(()=>{
        dispatch(logout())
      })
  }
  return (
    <button
    className="inline-bock text-shadow-sm text-[20px] !font-bold px-8 py-2 duration-300 hover:bg-blue-100 rounded-full"
    onClick={logoutHandler}
    >Logout</button>
  )
}

export default Logoutbtn