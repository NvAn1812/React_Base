import { useState } from 'react'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import Homepage from './ReactRouterDom/Pages.jsx'
import { Link, Route, Routes } from 'react-router-dom'
import { AboutPage, ContactPage } from './ReactRouterDom/Pages.jsx'
import { NavLink } from 'react-router-dom'
import NavBar from './ReactRouterDom/NavBar.jsx'
import Page404NotFound from './ReactRouterDom/PageNotFound.jsx'
import { RegistrationPage } from './ReactRouterDom/Pages.jsx'
import { Navigate } from 'react-router-dom'
import JobList from './ReactRouterDom/Job.jsx'
import { JobDetail } from './ReactRouterDom/Job.jsx'

function App() {


  return (
          
          <>
          <NavBar />

          <Routes>
            <Route path = '/' element = {<Navigate to='/home' replace />} />
            <Route path = '/home' element = {<Homepage />} />
            <Route path = '/about' element = {<AboutPage />} />
            <Route path = '/contact' element = {<ContactPage />} />
            <Route path = '/register' element = {<RegistrationPage />} />
            <Route path = '/jobs' element = {<JobList />} />
            <Route path = '*' element = {<Page404NotFound />} />
            <Route path = '/jobs/:id' element = {<JobDetail />} />
          </Routes>


          </>
  )
}

export default App
