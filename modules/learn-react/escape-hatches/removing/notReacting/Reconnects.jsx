import { useEffect, useState } from "react"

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
}

export default ChatRoom
