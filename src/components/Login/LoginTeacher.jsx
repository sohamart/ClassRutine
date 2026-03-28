import React from 'react'
import { useState } from 'react'

const LoginTeacher = (props) => {
  const [name, setname] = useState("")
      const [email, setemail] = useState("")
      const [password, setpassword] = useState("")
  
      const formhandel = (e) => {
          e.preventDefault()
          console.log(name,email,password)
          setname("")
          setemail("")
          setpassword("")
  
      }
  
    return (
      <>
          <form
          onSubmit={(e)=>{
              formhandel(e)
                  
              }}
          className={`bg-yellow-400 relative h-100 lg:w-100 lg:h-115 lg:p-5 w-80 md:w-180 md:h-220 p-5 md:p-15 rounded-2xl shadow-lg flex flex-col items-center justify-center`} action="">
              <h1 className=' absolute md:top-20 lg:top-5  top-5 text-2xl lg:text-2xl uppercase font-bold md:text-5xl' >teacher Login</h1>
              <input
              value={name}
              onChange={(e)=>{
                  setname(e.target.value)
              }}
              placeholder='Name' required className='bg-white pl-4 md:placeholder:text-2xl rounded-2xl w-60 h-10 mt-5 md:w-120 md:h-20 md:mt-10  lg:w-80 lg:h-13 lg:mt-5' type="text" />
              <input
              value={email} 
              onChange={(e)=>{
                  setemail(e.target.value)
              }}
              placeholder='Email' required className='bg-white pl-4 md:placeholder:text-2xl rounded-2xl w-60 h-10 mt-5 md:w-120 md:h-20 md:mt-10  lg:w-80 lg:h-13 lg:mt-5' type="email" />
              <input
              value={password}
              onChange={(e)=>{
                  setpassword(e.target.value)
              }}
              placeholder='Password' required className=' bg-white pl-4 md:placeholder:text-2xl rounded-2xl w-60 h-10 mt-5 md:w-120 md:h-20 md:mt-10  lg:w-80 lg:h-13 lg:mt-5' type="password" />
              <button className= ' active:scale-95 duration-300 bg-black text-white rounded-2xl w-25 h-11 mt-5 md:text-2xl md:w-60 md:h-20 md:mt-10  lg:w-33 lg:h-14 uppercase border border-amber-50 lg:mt-5'>Login</button>
          </form>
      </>
    )
  }

export default LoginTeacher
