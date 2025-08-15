import React from 'react'
import '../StyleSheet/Component_style/RightSidebar.css'
import assets from '../assets/assets'

const RightSidebar = () => {
  return (
    <>
    <div className="rs">
      <div className="rs_profile">
         <img src={assets.profile_img} alt='img'/>
            <h2>Aswhani vashishtha<img className='dot' src={assets.green_dot} alt='img'/></h2>
            <p>Hey, There i am ashwani vashishtha using Av_chat app</p>
      </div>
      <hr></hr>
      <div className="rs_media">
        <p>media</p>
        <div>
          <img src={assets.pic1} alt="" />
          <img src={assets.pic2} alt="" />
          <img src={assets.pic3} alt="" />
          <img src={assets.pic4} alt="" />
          <img src={assets.pic1} alt="" />
        </div>
      </div>
      <button>Logout</button>
    </div>
        </>
  )
}

export default RightSidebar