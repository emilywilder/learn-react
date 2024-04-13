import { useContext, useEffect, useRef, useState } from "react"

import { createConnection } from "./net"
import { ChatContext, ChatRoomRender } from "./Chat"

const serverUrl = "https://localhost:7005" // port changed from exmple

function ChatRoom({ options }) {
    const [message, setMessage] = useState("")

    useEffect(() => {
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, [options]) // ✅ All dependencies declared
    // ...
    const [setSelected, messages] = useContext(ChatContext)

    const title = "Props"

    return (
        <ChatRoomRender
            roomId={options.roomId}
            title={title}
            messages={messages}
            socketOptions={options}
            setSelected={setSelected}
        >
            This chat reconnects on every render since its options are defined
            by a prop, and each prop is a different object.
        </ChatRoomRender>
    )
}

export default function Props() {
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
            <ChatRoom
                roomId={selected}
                options={{
                    serverUrl: serverUrl,
                    roomId: selected,
                }}
            />
        </ChatContext.Provider>
    )
}
