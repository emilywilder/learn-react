import { useState, useEffect } from "react"
// unable to import as described in the example
import { experimental_useEffectEvent as useEffectEvent } from "react"

function ChatRoom({ roomId, onReceiveMessage }) {
    const [messages, setMessages] = useState([])

    const onMessage = useEffectEvent((receivedMessage) => {
        onReceiveMessage(receivedMessage)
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
}

export default ChatRoom
