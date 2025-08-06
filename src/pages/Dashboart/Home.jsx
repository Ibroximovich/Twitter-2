import React, { useState } from 'react'
import { Button, Heading, Input } from '../../components'
import { CalendarIcon, ChooseImgIcon, CommentIcon, GifIcon, LikedIcon, ModeIcon, RepositeIcon, SmileIcon, StatistikIcon, StatistikIcons, UploadIcon } from '../../assets/icons'
import { AvatarImg, KebabImg } from '../../assets/images'
import PostItem from '../../components/PostItem'
import { useCookies } from 'react-cookie'
import { data } from 'react-router-dom'

const Home = () => {
  const [postImg,setPostImg] = useState(JSON.parse(localStorage.getItem("postImg")) || [
    {
      id:1,
      img:AvatarImg,
      username:"Designsta",
      email:"@inner · 25m",
      content:"Twitterdagi ayol-erkak qarama-qarshiliginglardan o'zinglar zerikmadinglarmi?",
      commentcomment:10,
      repostcount:1,
      likecount:8,
      upload:0,
      statistikcount:0,
      postImg:null
    },
    {
      id:2,
      img:AvatarImg,
      username:"cloutexhibition",
      email:"@inner · 25m",
      content:" YPIP dasturining bu yilgi sezoni ham o’z nihoyasiga yetmoqda. Mentorlik davomida talaba va yangi bitiruvchilarni o’sayotganini ko’rib hursand bo’ladi odam.-qarshiliginglardan o'zinglar zerikmadinglarmi?",
      commentcomment:0,
      repostcount:5,
      likecount:9,
      upload:0,
      statistikcount:0,
      postImg:null
    },
    {
      id:3,
      img:AvatarImg,
      username:"CreativePhoto",
      email:" @cloutexhibition · 1h",
      content:"Обетда..... Кечиринглар",
      commentcomment:10,
      repostcount:1,
      likecount:8,
      upload:null,
      statistikcount:0,
      postImg:KebabImg
    },
  ])
  const [chooseImg,setChooseImg] = useState(null)
  const [cokkies] = useCookies("token")

  function handleFunction(e){

    e.preventDefault()

    const data = {
       id:postImg[postImg.length-1].id ? postImg[postImg.length-1].id + 1 :1,
      img:AvatarImg,
      username:cokkies.token.email,
      email:cokkies.token.email,
      content:e.target.todo.value,
      commentcomment:0,
      repostcount:0,
      likecount:0,
      upload:0,
      statistikcount:0,
      postImg:chooseImg
    }

    setPostImg([data, ...postImg])
    setChooseImg(null)
  }
  localStorage.setItem("postImg",JSON.stringify(postImg))
  return (
    <>
    <div className='flex justify-between p-5 items-center border-b-[1px] boder-[#D8D8D8]'>
      <Heading title={"Home"} type={"h2"}/>
      <ModeIcon/>
    </div>
      <div>
        <div className='flex relative items-start gap-[15px] pl-[22px] border-b-[1px] border-[#D8D8D8]'>
        <img src={AvatarImg} alt="logo" width={60} height={60}/>
        <form onSubmit={handleFunction}>
          <Input name={"todo"} title={"What’s happening"} classList={"!border-none !text-[22px] !font-semibold !mb-[32px] !pt-[11px]"}/>
          <div className='flex gap-[20px] items-center pb-[46px]'>
            <label>
                <ChooseImgIcon/>
                <input onChange={(e) => setChooseImg(URL.createObjectURL(e.target.files[0]))} className='hidden' type="file" />
              </label>
            <button><GifIcon/></button>
            <button><StatistikIcon/></button>
            <button><SmileIcon/></button>
            <button><CalendarIcon/></button>
          </div>
          <Button classList={"!w-[108px] !absolute !right-2 !bottom-1"}>Tweet</Button>
        </form>
        </div>
      </div>

      <div>
        {postImg.map(item => (
          <PostItem key={item.id} item={item}/>
        ))}
      </div>
    </>
  )
}

export default Home
