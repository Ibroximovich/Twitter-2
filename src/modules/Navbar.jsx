import React, { useState } from 'react'
import { Button, RouteList } from '../components'
import { NavLink } from 'react-router-dom'
import { AvatarImg, TwitterLogo } from '../assets/images'
import { useCookies } from 'react-cookie'
import {  MoreIcon2 } from '../assets/icons'

const Navbar = () => {
    const [cokkie,removeCookies] = useCookies("token")
    console.log(cokkie.token);
    
    const [active,setActive] = useState("/")

    function handleBtn(){
        const isConfirm = confirm("Chiqib ketmoqchimisz")

        if(isConfirm){
            removeCookies("token")
        }
    }
  return (
     <>
     
    <div className='w-[283px] h-[100vh] pt-[31px] pr-[53px]  overflow-y-auto'>
        <img src={TwitterLogo} alt="logo" width={40} height={33} />
        <div className='flex flex-col gap-[30px] mt-[49px]'>
        {RouteList.map(item => <NavLink onClick={() => setActive(item.path)} className={"flex items-center gap-[20px]"} to={item.path}>
            {active == item.path ? item.iconActive : item.icon}
            <span>{item.title}</span>
        </NavLink>)}
        <Button classList={"!py-[15px] !px-[90px]"}>
                Tweet
        </Button>
        </div>
        <div className='flex justify-between items-center pt-[200px] overflow-y-auto'>
            <div className='flex gap-[10px] items-center'>
            <img src={AvatarImg} alt="logo" width={50} height={50} />
            <div className='flex flex-col gap-[2px] '>
                <strong>{cokkie.token.email}</strong>
                <strong>{cokkie.token.email}</strong>
            </div>
            </div>
           <button onClick={handleBtn}> <MoreIcon2/></button>
        </div>

    </div>

     </>
  )
}

export default Navbar
