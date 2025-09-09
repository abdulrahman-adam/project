
import { ShopContext } from '../context/ShopContext'
import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
const Login = () => {
  const [currentState, setCurrentState] = useState('Login')

  // getting the token from ShopContex
  const {token, setToken, navigate, backendUrl} = useContext(ShopContext);

  // On storing the value of inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async(event) => {
      event.preventDefault();
      // getting the response from API
      try {
        if(currentState === 'Sign Up') {
          // On calling Regisster API
          const response = await axios.post(backendUrl + '/api/user/register', {name, email, password})
          console.log(response.data);
         // On store the token
         if(response.data.success) {
          setToken(response.data.token)
          // Save the token to localStorage
          localStorage.setItem('token', response.data.token);
          //  toast.success(currentState === 'Sign Up' ? 'Registration successful!' : 'Login successful!');
         } else {
          toast.error(response.data.message);
         }
          // console.log(response.data);
          // if the currentState !== 'Sign Up'
          // On calling the login API
        } else {
          // Login API
          const response = await axios.post(backendUrl + '/api/user/login', {email, password});
          if(response.data.success) {
            setToken(response.data.token);
            //Save the token to localStorage
            localStorage.setItem('token', response.data.token);
          } else {
            toast.error(response.data.message);
          }
          
          // console.log(response.data)

        }
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
  }

  useEffect(()=> {
    if(token) {
      navigate('/')
    }
  }, [token])
  return (
    <div>
      <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800 '>
          <div className='inline-flex items-center gap-2 mb-2 mt-10'>
            <p className='prata-regular text-3xl'>{currentState}</p>
            <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>
          </div>
          {currentState === 'Login' ? '' : <input onChange={(e) => setName(e.target.value)} value={name} type="text" className='w-full px-3 py-2 border border-gray-800' placeholder='Name' required/>}
          <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" className='w-full px-3 py-2 border border-gray-800' placeholder='Email' required/>
          <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" className='w-full px-3 py-2 border border-gray-800' placeholder='Password' required/>
          <button className='w-full bg-black text-white font-light px-8 py-2 mt-4'>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
          <div className='w-full flex justify-between text-sm mt-[-8px]'>
            <p className='cursor-pointer'>Forgot your password</p>
            {
              currentState === 'Login'
              ? <p className='cursor-pointer' onClick={(()=>setCurrentState('Sign Up'))}>Create account</p>
              : <p className='cursor-pointer' onClick={(()=>setCurrentState('Login'))}>Login Here</p>
            }
          </div>
      </form>
    </div>
  )
}

export default Login
