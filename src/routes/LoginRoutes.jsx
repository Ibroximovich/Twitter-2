import React, { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { PagesLoading, PATH } from '../components'
import { Login } from '../pages'

const LoginRoutes = () => {
  return (
    <Routes>
        <Route path={PATH.main} element ={
          <Suspense fallback ={<PagesLoading/>}><Login/></Suspense>
        }/>
    </Routes>
  )
}

export default LoginRoutes
