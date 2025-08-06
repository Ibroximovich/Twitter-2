import React, { useState } from 'react'
import { LoadingImg, TwitterLogo } from '../../assets/images'
import { Button, Heading, Input, PagesLoading } from '../../components'
import { useCookies } from 'react-cookie'

const Login = () => {
  const [loading,setLoading] = useState(false)
  const [_cookies, setCookie] = useCookies(['token']);
  
  function handleFunction(e){
    setLoading(true)
    e.preventDefault()
    
    const newObj = {
      email:e.target.login.value,
      password:e.target.password.value
    }
    setTimeout(() =>{
      setCookie("token",newObj)
    },1000)
    

  }

  return (
    <>
    <div className='w-[450px] mx-auto mt-[60px]'>
      <div className='flex flex-col gap-[36px]'>
        <img src={TwitterLogo} alt="logo" width={50} height={40} />
        <Heading type={"h1"} title={'Log in to Twitter'}/>
      </div>
      <form onSubmit={handleFunction} className='mt-[36px] flex flex-col gap-[25px]'>
        <Input type={"text"} title={"Phone number, email address"} name={"login"}/>
        <Input type={"password"} title={"Password"} name={"password"}/>
        <Button>
          {loading ? <img className='scale-[2] mx-auto' src={LoadingImg} alt="logo" width={25} height={25} /> : "Login In"}
        </Button>
      </form>
    </div>

    </>
  )
}

export default Login
