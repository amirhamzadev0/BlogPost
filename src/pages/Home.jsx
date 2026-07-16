import React from 'react'
import Nabvar from '../component/Navbar'
import Header from '../component/Header'
import Blog from './Blog'
import Bloglist from '../component/Bloglist'
import Newsletter from '../component/Newsletter'
import Footer from '../component/Footer'
const Home = () => {
  return (
    <div>
      <Nabvar />
      <Header/>
      <Bloglist/>
      <Newsletter/>
      <Footer/>
    </div>
  )
}

export default Home
