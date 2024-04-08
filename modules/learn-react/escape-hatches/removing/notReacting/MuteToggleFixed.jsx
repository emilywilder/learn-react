import { useState, useEffect, useContext } from "react"
// unable to import as described in the example
import { experimental_useEffectEvent as useEffectEvent } from "react"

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

    const onMessage = useEffectEvent((receivedMessage) => {
        setMessages((msgs) => [...msgs, receivedMessage])
        if (!isMuted) {
            playSound()
        }
    })

    useEffect(() => {
        const connection = createConnection()
        connection.connect()
        connection.on("message", (receivedMessage) => {
            onMessage(receivedMessage)
        })
        return () => connection.disconnect()
        // eslint doesn't interpret useEffectEvent correctly
        // eslint-disable-next-line
    }, [roomId]) // ✅ All dependencies declared
    // ...
    const title = "Uses useEffectEvent()"

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={socket}
            isMuted={isMuted}
            setIsMuted={setIsMuted}
        >
            This chat uses useEffectEvent() to separate the mute toggle from the
            connectivity functions, and toggling mute doesn&apos;t reconnect.
        </ChatRoomRender>
    )
}

export default ChatRoom
