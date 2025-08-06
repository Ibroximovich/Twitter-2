import React from 'react'
import Heading from './Heading'
import { HomeIcon, SettingsIcon, SettingsIcons } from '../assets/icons'
import { MushtariyImg } from '../assets/images'

const Trends  = ({title}) => {
  return (
    <div className='w-[373px] bg-[#F7F9F9] rounded-[10px] pt-[20px] pb-[30px] pr-[20px] pl-[15px] flex flex-col gap-[15px] mt-[20px]'>
        <div className='flex justify-between items-center'>
            <Heading type={"h2"} title={"Trends for you"}/>
            <SettingsIcons/>
        </div>
      {title.map(item =>(
        <div className='flex justify-between items-start'>
            <div>
                <span>{item.title}</span>
                <h3>{item.h3}</h3>
                <span>{item.like}</span>
                <span>{item.active}</span>
            </div>
            <span className='block mt-[10px]'>{item.icon}</span>
        </div>
      ))}
    </div>
  )
}

export default Trends 
