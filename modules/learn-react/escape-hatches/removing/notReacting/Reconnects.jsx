import { useEffect, useState } from "react"

import { FakeSocket } from "./net"
import { ChatRoomRender } from "./Chat"

const socket = new FakeSocket(0)
const createConnection = () => {
    return socket
}

function ChatRoom({ roomId }) {
    const [messages, setMessages] = useState([])
    const [isMuted, setIsMuted] = useState(false)

    useEffect(() => {
        const connection = createConnection()
        connection.connect()
        connection.on("message", (receivedMessage) => {
            setMessages((msgs) => [...msgs, receivedMessage])
            if (!isMuted) {
                playSound()
            }
        })
        return () => connection.disconnect()
    }, [roomId, isMuted]) // ✅ All dependencies declared
    // ...
    const title = "Reconnects When a Message is Received"
    const playSound = () => console.log("sound played")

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
