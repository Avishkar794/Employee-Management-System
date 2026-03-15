import React, { useState } from 'react'

const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault();

        setEmail('')
        setPassword('')
    }

  return (
    <div className='flex justify-center items-center h-screen w-screen'>
        <div className='border-2 rounded-xl border-emerald-600 p-20'>
            <form 
            className='flex flex-col justify-center items-center gap-4'
            onSubmit={(e) => {submitHandler(e)}}>

                <input required 
                value = {email}
                onChange={(e) => {
                    setEmail(e.target.value)
                }}
                className='text-white outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400' 
                type="email" 
                placeholder='Enter your email' />

                <input required 
                value = {password}
                onChange={(e) => {
                    setPassword(e.target.value)
                }}
                className='text-white outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400' 
                type="password" 
                placeholder='Enter your password' />

                <button className='bg-emerald-600 text-white font-bold py-2 px-6 rounded-full hover:bg-emerald-700'>Login</button>
            </form>
        </div>
    </div>
  )
}

export default Login