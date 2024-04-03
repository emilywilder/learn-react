import { FakeSocket } from "./net"
import { useEffect, useRef, useState } from "react"
import { ChatRoomRender } from "./Chat"

const socket = new FakeSocket(0)
const createConnection = () => {
    return socket
}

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
