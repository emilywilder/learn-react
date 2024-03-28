import { createConnection } from "net"
import { useEffect, useState } from "react"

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
}
