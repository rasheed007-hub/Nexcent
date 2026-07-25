import React from 'react'
import './Hero.css'
import heroIMG from '../../assets/Images/Illustration.png'

const Hero = () => {
  return (
    <div className='heroSection gen'>
        <div className='heroText'>
            <h1>Lessons and insights <br /><span>from 8 years</span></h1>
            <p>Where to grow your business as a photographer. Site or social media?</p>
            <div className='reg'>
                <button className='btn'>Register</button>
            </div>
        </div>
        <div className='heroImg'>
          <img src={heroIMG} alt="" />
        </div>
    </div>
  )
}

export default Hero