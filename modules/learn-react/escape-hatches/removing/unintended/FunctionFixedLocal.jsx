import { useContext, useEffect, useRef, useState } from "react"

import { createConnection } from "./net"
import { ChatContext, ChatRoomRender } from "./Chat"

const serverUrl = "https://localhost:7004" // port changed from exmple

function ChatRoom({ roomId }) {
    const [message, setMessage] = useState("")

    useEffect(() => {
        function createOptions() {
            return {
                serverUrl: serverUrl,
                roomId: roomId,
            }
        }

        const options = createOptions()
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, [roomId]) // ✅ All dependencies declared
    // ...
    const [setSelected, messages] = useContext(ChatContext)

    const title = "Local Function"

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socketOptions={{
                serverUrl: serverUrl,
                roomId: roomId,
            }}
            setSelected={setSelected}
        >
            This chat does not reconnect since the options are returned from a
            function in the useEffect() local namespace.
        </ChatRoomRender>
    )
}

export default function FunctionFixedLocal() {
    const [messages, setMessages] = useState([])
    const [selected, setSelected] = useState(0)
    const connectionRef = useRef({})

    const onMessage = (receivedMessage) => {
        setMessages((msgs) => [...msgs, receivedMessage])
    }

    if (!(selected in connectionRef.current)) {
        // if we don't have a connection for this room, make one
        const options = {
            serverUrl: serverUrl,
            roomId: selected,
        }
        connectionRef.current[selected] = createConnection(options)
        connectionRef.current[selected].on("message", (receivedMessage) => {
            onMessage(receivedMessage)
        })
    }

    return (
        <ChatContext.Provider value={[setSelected, messages]}>
            <ChatRoom roomId={selected} />
        </ChatContext.Provider>
    )
}
