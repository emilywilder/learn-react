import { useEffect, useState } from "react"
import useSound from "use-sound"

import messageSendSfx from "/public/sounds/msg-notification-high.ogg"
import messageRecvSfx from "/public/sounds/msg-notification-low.ogg"

import { FakeSocket } from "./net"
import { ChatRoomRender } from "./Chat"

const socket = new FakeSocket(0)
const createConnection = () => {
    return socket
}

function ChatRoom({ roomId }) {
    const [messages, setMessages] = useState([])
    const [isMuted, setIsMuted] = useState(false)
    const [playSend] = useSound(messageSendSfx) // not in example, must be in initialization
    const [playRecv] = useSound(messageRecvSfx) // not in example, must be in initialization
    const playSound = (msg) => (msg.userId === 0 ? playRecv() : playSend())

    useEffect(() => {
        const connection = createConnection()
        connection.connect()
        connection.on("message", (receivedMessage) => {
            setMessages((msgs) => [...msgs, receivedMessage])
            if (!isMuted) {
                playSound(receivedMessage)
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
