import React from 'react'
import { TwitterLogo } from '../assets/images'
import { LoadingActive } from '../assets/images'

const PagesLoading = ({isactive}) => {
  return (
    <div className='flex h-[100vh] items-center'>
       <img className={isactive ? "mx-auto" : "mx-auto Loading-img"} src={isactive ? LoadingActive : TwitterLogo } alt="logo" width={100} height={100} />
    </div>
  )
}

export default PagesLoading
