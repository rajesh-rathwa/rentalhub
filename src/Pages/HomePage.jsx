import React from 'react'
import Banner from '../Components/Banner.jsx'
import Request from '../Components/Request.jsx'
import Offers from '../Components/Offers.jsx'
import FunFacts from '../Components/FunFacts.jsx'
import Blog from '../Components/Blog.jsx'
import Contact from '../Components/Contact.jsx'

const HomePage = () => {
  return (
    <div> 
        <Banner/>
        <Request/>
        <Offers/>
        <FunFacts/>
        <Blog/>
        <Contact/>
    </div>
  )
}

export default HomePage