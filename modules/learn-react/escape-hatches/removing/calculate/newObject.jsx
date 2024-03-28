import { createConnection, getSocket } from "./net"
import { useEffect, useState } from "react"
import { ChatRoomRender } from "./Chat"

function ChatRoom({ roomId }) {
    const [messages, setMessages] = useState([])
    useEffect(() => {
        const connection = createConnection()
        connection.connect()
        connection.on("message", (receivedMessage) => {
            setMessages([...messages, receivedMessage])
        })
        return () => connection.disconnect()
    }, [roomId, messages]) // ✅ All dependencies declared
    // ...
    const title = "Replaces Messages on Each New Message"
    const socket = getSocket()
    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={socket}
        />
    )
}

export default ChatRoom
