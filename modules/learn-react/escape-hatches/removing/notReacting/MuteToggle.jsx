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
                playSound()
            }
        })
        return () => connection.disconnect()
    }, [roomId, isMuted, playSound]) // ✅ All dependencies declared
    // original line:
    // }, [roomId, isMuted]) // ✅ All dependencies declared

    // ...
    const title = "Mute Toggle"

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={socket}
            isMuted={isMuted}
            setIsMuted={setIsMuted}
        >
            This chat has the mute state as a necessary dependency of its
            useEffect. This has the side effect of the chat room reconnecting
            whenever mute is toggled.
        </ChatRoomRender>
    )
}

export default ChatRoom
