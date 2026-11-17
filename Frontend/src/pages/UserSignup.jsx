import React, { useState } from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import axios from 'axios'
import {UserDataContext} from '../context/UserContext'
const UserSignup = () => {

   const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const [userData, setUserData] = useState({})

  const navigate = useNavigate()

  const { user , setUser} = React.useContext(UserDataContext)

  const submitHandler = async ( e) => {
    e.preventDefault()

      const newUser = {
      fullname:{
        firstname:firstname,
        lastname:lastname
      },
      email:email,
      password:password

      }
      const response = await  axios.post(`${import.meta.env.VITE_BASE_URL}/users/register` ,newUser )

      if(response.status === 201) {
        const data = response.data
        setUser(data.user)
        localStorage.setItem('token' , data.token)
        navigate('/home')
      }
      
    setEmail('')
    setFirstname('')
    setLastname('')
    setPassword('')
  }
  return (
     <div className='p-7 h-screen flex flex-col justify-between'>
   <div>
     <img className = 'w-16 mb-10' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
    <form onSubmit={(e) => {
      submitHandler(e)
    }}>

      <h3 className='text-lg font-medium mb-2'>What,s your Name</h3>
        <div className='flex gap-4 mb-6'>
           <input 
      required 
      className ='bg-[#eeeeee] w-1/2 rounded px-4 py-2 text-base placeholder:text-sm' 
      type="text" 
      placeholder='First name'  
      value={firstname}
      onChange={(e) => {
        setFirstname(e.target.value)
      }}
      />
       <input 
      required 
      className ='bg-[#eeeeee]  w-1/2 rounded px-4 py-2 text-base placeholder:text-sm' 
      type="text" 
      placeholder='Last name'  
      value={lastname}
      onChange={(e) => {
        setLastname(e.target.value)
      }}
      />
        </div>
      <h3 className='text-lg font-medium mb-2'>What,s your Email</h3>
      <input 
      required 
      value={email}
      onChange={(e) => {
        setEmail(e.target.value)
      }}
      className ='bg-[#eeeeee] mb-6 rounded px-4 py-2 w-full text-base placeholder:text-sm' 
      type="email" 
      placeholder='email@example.com'  
      
      />
      <h3 className='text-lg font-medium mb-2'>Enter your Pawssword</h3>
      <input 
      className ='bg-[#eeeeee] mb-6 rounded px-4 py-2 w-full text-base placeholder:text-base' 
      value={password}
      onChange={(e)=> {
        setPassword(e.target.value)
      }}
      required 
      type="password" 
      placeholder='password' />
      <button className ='bg-[#111] text-white font-medium mb-3 rounded px-4 py-2  w-full text-lg placeholder:text-base'>Create account</button>

    </form>
        <p className='text-center'>Already have a acccount? <Link to='/login' className='text-blue-600'>Login here</Link></p>
   </div>
   <div>
       <p className='text-[10px] leading-tight'>This site is protected by reCAPTCHA and the <span className='underline'>Google Privacy
            Policy</span> and <span className='underline'>Terms of Service apply</span>.</p>
   </div>
   </div>
  )
}

export default UserSignup