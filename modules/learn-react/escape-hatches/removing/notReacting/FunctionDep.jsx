import { useState, useEffect, useContext } from "react"
// unable to import as described in the example
import { experimental_useEffectEvent as useEffectEvent } from "react"

import { FakeSocket } from "./net"
import { ChatRoomRender, ChatContext } from "./Chat"

const socket = new FakeSocket(0)
const createConnection = () => {
    return socket
}

function ChatRoom({ roomId, onReceiveMessage }) {
    // this line from the exmaple doesn't work due to
    // the onReceiveMessage needing setMessage()
    // const [messages, setMessages] = useState([])

    useEffect(() => {
        const connection = createConnection()
        connection.connect()
        connection.on("message", (receivedMessage) => {
            onReceiveMessage(receivedMessage)
        })
        return () => connection.disconnect()
    }, [roomId, onReceiveMessage]) // ✅ All dependencies declared
    // ...
    const title = "Function Dependency"
    const messages = useContext(ChatContext)

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={socket}
        >
            This chat receives a function to handle messages being received.
            Since the function changes on every render, the chat reconnects on
            each message.
        </ChatRoomRender>
    )
}

export default function FunctionDep({ roomId }) {
    const [messages, setMessages] = useState([])
    return (
        <ChatContext.Provider value={messages}>
            <ChatRoom
                roomId={roomId}
                onReceiveMessage={(receivedMessage) => {
                    setMessages((msgs) => [...msgs, receivedMessage])
                }}
            />
        </ChatContext.Provider>
    )
}
