import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { RouteList } from '../components/routeList'
import { Navbar, Sitebar } from '../modules'

const DashboartRoutes = () => {
  return (
    <div className='containers flex justify-between'>
    <Navbar/>
    <div className='w-[910px] overflow-y-auto border-x-[1px] h-[100vh]'>
    <Routes>
        {RouteList.map( item =>(   <Route path={item.path} element ={item.element}/>))}
    </Routes>
    </div>
    <Sitebar/>
    </div>
  )
}

export default DashboartRoutes
