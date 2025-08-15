import React from 'react'
import '../StyleSheet/Component_style/ChatBox.css'
import assets from '../assets/assets'

const ChatBox = () => {
  return (
    <>
    <div className="chat_box">
        <div className="chat_user">
            <img src={assets.profile_img} alt='img'/>
            <p>Aswhani vashishtha<img className='dot' src={assets.green_dot} alt='img'/></p>
            <img src={assets.help_icon} alt="help_icon" className="help_icon" />
        </div>

    <div className="chat_msg">
        <div className="s_msg">
            <p className="msg">Lorem ipsum dolor sit amet . The graphic and typographic...</p>
            <div>
                <img src={assets.profile_img} alt="" />
                <p>2.30 PM</p>
            </div>
        </div>
        <div className="s_msg">
           <img src={assets.pic1} alt="" className="msg_img" />
            <div>
                <img src={assets.profile_img} alt="" />
                <p>2.30 PM</p>
            </div>
        </div>
        <div className="r_msg">
            <p className="msg">Lorem ipsum dolor sit amet . The graphic and typographic...</p>
            <div>
                <img src={assets.profile_img} alt="" />
                <p>2.30 PM</p>
            </div>
        </div>
    </div>





        <div className="chat_input">
            <input type="text" placeholder='Send a message' />
            <input type="file" id='image' accept='image/png, image/jpeg' hidden/>
            <label htmlFor='image'>
                <img src={assets.gallery_icon} alt=''/>
            </label>
            <img src={assets.send_button} alt=''/>
        </div>
    </div>
    </>
  )
}

export default ChatBox