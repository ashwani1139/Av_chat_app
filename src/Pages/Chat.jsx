import React from 'react'
import '../StyleSheet/chat.css'
import LeftSidebar from '../Components/LeftSidebar'
import ChatBox from '../Components/ChatBox'
import RightSidebar from '../Components/RightSidebar'
const Chat = () => {
  return (
    <>
    <div className="chat">
      <div className="chat_container">
        <LeftSidebar/>
        <ChatBox/>
        <RightSidebar/>

      </div>
    </div>
    </>
  )
}
 
export default Chat