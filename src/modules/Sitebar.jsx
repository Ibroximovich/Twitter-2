import React from 'react'
import { Button, Heading, Input, Trends } from '../components'
import { MoreIcon2, SettingsIcon } from '../assets/icons'
import { MushtariyImg, Shuhrat } from '../assets/images'
import { NavLink } from 'react-router-dom'

const Sitebar = () => {
  const arr = [
    {
      id:1,
      h2:<Heading type={"h2"} title={"Trends for you"} classList={"!text-[24px]"}/>,
      title:"Trending in Germany",
      h3:<Heading type={"h3"} title={"Revolution"} classList={"!text-[20px]"}/>,
      like:"50.4K Tweets",
      icon:<MoreIcon2/>
    },
    {
      id:2,
      title:"Trending in Germany",
      h3:<Heading type={"h3"} title={"Revolution"} classList={"!text-[20px]"}/>,
      like:"50.4K Tweets",
      icon:<MoreIcon2/>
    },
    {
      id:3,
      title:"Trending in Germany",
      h3:<Heading type={"h3"} title={"Revolution"} classList={"!text-[20px]"}/>,
      like:"50.4K Tweets",
      icon:<MoreIcon2/>,
      active:<NavLink to={"#"} className={"text-[#1DA1F2] text-[18px] block mt-[30px]"}>Show more</NavLink>
    }
  ]
 
  return (
    <div className='w-[402px] pt-[20px] pl-[28px] h-[100vh] overflow-y-auto'>
       <Input type={"text"} title={"Search Twitter"} classList={"!bg-[#EFF3F4] !py-[15px] !pl-[64px] !rounded-[31px] !border-none bg-img "}/>
        <Trends title={arr}/>
        <div className='w-[373px] pt-[20px] pb-[25px] px-[20px] bg-[#F7F9F9] rounded-[10px] mt-[25px]'>
          <Heading type={"h2"} title={"You might like"} classList={"!text-[24px]"}/>
          <div className='flex justify-between mt-[25px]'>
            <div className='flex gap-[13px] '>
              <img src={MushtariyImg} alt="logo" width={60} height={60}/>
              <div>
                <Heading type={"h3"} title={"Mushtariy"} classList={"!text-[18px] !font-semibold"}/>
                <span className='text-[18px] opacity-[60%]'>@Mushtar565266 </span>
              </div>
            </div>
            <Button classList={"!py-[10px] !w-[100px] !bg-black !rounded-[50px]"}>Follow</Button>
          </div>
          <div className='flex justify-between mt-[25px]'>
            <div className='flex gap-[13px] '>
              <img src={Shuhrat} alt="logo" width={60} height={60}/>
              <div>
                <Heading type={"h3"} title={"Shuhratbek"} classList={"!text-[18px] !font-semibold"}/>
                <span className='text-[18px] opacity-[60%]'>@mrshukhrat</span>
              </div>
            </div>
            <Button classList={"!py-[10px] !w-[100px] !bg-black !rounded-[50px]"}>Follow</Button>
          </div>
            <NavLink to={"#"} className={"text-[#1DA1F2] text-[18px] block mt-[30px]"}>Show more</NavLink>
        </div>
        <p className='mt-[30px] mb-[10px]'>Terms of Service Privacy Policy Cookie Policy</p>
        <p>Imprint Ads Info More ··· © 2021 Twitter, Inc.</p>

    </div>
  )
}

export default Sitebar
