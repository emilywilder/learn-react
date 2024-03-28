import { createConnection } from "./net"
import { useEffect, useState } from "react"
import { ChatRoomRender } from "./Chat"

function ChatRoom({ roomId }) {
    const [messages, setMessages] = useState([])
    useEffect(() => {
        const connection = createConnection()
        connection.connect()
        connection.on("message", (receivedMessage) => {
            setMessages((msgs) => [...msgs, receivedMessage])
        })
        return () => connection.disconnect()
    }, [roomId]) // ✅ All dependencies declared
    // ...
    const title = "Uses Updater Function to Update Messages"
    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            setMessages={setMessages}
        />
    )
}

export default ChatRoom
