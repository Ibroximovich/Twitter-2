import React from 'react'
import { CommentIcon, LikedIcon, RepositeIcon, StatistikIcons, UploadIcon } from '../assets/icons'

const PostItem = ({item}) => {
  return (
      <div key={item.id} className='flex p-5 gap-[15px] border-b-[1px] boder-[#D8D8D8]'>
            <img className='w-[60px] h-[60px]' src={item.img} alt="logo" width={60} height={60}/>
            <div className='w-[80%]'>
              <div className='flex flex-col p-[5px]'>
                <div className='flex items-center gap-[5px]'>
                    <strong className='text-[20px] font-bold'>{item.username}</strong>
                    <p>{item.email}</p>
                </div>
                  <p>{item.content}</p>
                  {item.postImg &&   <img className='w-full mt-[15px]' src={item.postImg} alt="logo" />}
               
              </div>
              <div className='flex justify-between mt-[22px]'>
                <div className='flex'>
                  <CommentIcon/>
                  <span>{item.commentcomment}</span>
                </div>
                <div className='flex'>
                  <RepositeIcon/>
                  <span>{item.repostcount}</span>
                </div>
                <div className='flex'>
                  <LikedIcon/>
                  <span>{item.likecount}</span>
                </div>
                <div className='flex'>
                  <UploadIcon/>
                  <span>{item.statistikcount}</span>
                </div>
                <div className='flex'>
                  <StatistikIcons/>
                  <span>{item.statistikcount}</span>
                </div>
              </div>
            </div>

          </div>
  )
}

export default PostItem
