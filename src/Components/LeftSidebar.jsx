import React from 'react'
import '../StyleSheet/Component_style/LeftSidebar.css'
import assets from '../assets/assets'
const LeftSidebar = () => {
  return (
    <>
    <div className="ls">
        <div className="ls_top">
            <div className="ls_nav">
                <img src={assets.logo} alt='Logo' className='logo'/>
                <div className="menu">
                    <img src={assets.menu_icon} alt='menu_icon' className='menu_icon'/>
                    <div className="sub_menu">
                        <p>Profile Edit</p>
                        <hr></hr>
                        <p>Logout</p>
                    </div>
                </div>
            </div>
            <div className="ls_sreach">
            <img src={assets.search_icon} alt='Serach_icon' className='Serach_icon'/>
            <input type='text' placeholder='sreach here...' name='sreach'/>
            </div>
        </div>
        <div className="ls_list">
            {
                Array(12).fill("").map((item,index)=>(
                    <div key={index} className="friends">
                     <img src={assets.profile_img} alt='profile_img'/>
                        <div>
                            <p>Ashwani</p>
                            <span>How are you</span>
                        </div>
                     </div>
                    

                ))
            }
        </div>
    </div>
    </>
  )
}

export default LeftSidebar