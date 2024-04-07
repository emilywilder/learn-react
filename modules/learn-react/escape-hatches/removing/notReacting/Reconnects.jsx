import { useContext, useEffect, useState } from "react"

import { FakeSocket } from "./net"
import { ChatRoomRender, SfxContext } from "./Chat"

const socket = new FakeSocket(0)
const createConnection = () => {
    return socket
}

function ChatRoom({ roomId }) {
    const [messages, setMessages] = useState([])
    const [isMuted, setIsMuted] = useState(false)
    const playSound = useContext(SfxContext) // not in example

    useEffect(() => {
        const connection = createConnection()
        connection.connect()
        connection.on("message", (receivedMessage) => {
            setMessages((msgs) => [...msgs, receivedMessage])
            if (!isMuted) {
                playSound(receivedMessage)
                // example line was:
                // playSound()
            }
        })
        return () => connection.disconnect()
    }, [roomId, isMuted, playSound]) // ✅ All dependencies declared
    // ...
    const title = "Reconnects When a Message is Received"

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
