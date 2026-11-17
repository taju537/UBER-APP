import React, {useContext , useEffect, useState} from 'react'
import { captainDataContext } from '../context/CaptainContext'
import {  useNavigate } from 'react-router-dom'
import axios from 'axios'

const CaptainProtectWrapper = ({children}) => {

    const token = localStorage.getItem('token')
    const navigate =useNavigate()
    const {captain , setCaptain } = useContext(captainDataContext)
    const [isLoading , setIsloading] = useState(true)


    useEffect(() => {
        if(!token) {
            navigate('/captain-login')
        }
    } , [token])

    axios.get(`${import.meta.env.VITE_BASE_URL}/captains/profile` ,{
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then((response) => {
      if(response.status === 200) {
        const data = response.data
        setCaptain(data.captain)
        setIsloading(false)
      }
    })
      .catch(err=> {
        console.log(err);
        localStorage.removeItem('token')
        navigate('/captain-login')
        
      })

    if (isLoading) {
      return (
        <div>Loading...</div>
      )
    }


  return (
    <>
    {children}
    </>
  )
}

export default CaptainProtectWrapper