import { useContext, useEffect, useRef, useState } from "react"

import { createConnection } from "./net"
import { ChatContext, ChatRoomRender, findRoomByName } from "./Chat"

const options = {
    serverUrl: "https://localhost:7002", // port changed from exmple
    roomId: findRoomByName("Music").id, // translate the example roomId: string to our roomId: number
}

function ChatRoom() {
    const [message, setMessage] = useState("")

    useEffect(() => {
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, []) // ✅ All dependencies declared
    // ...
    const [setSelected, messages] = useContext(ChatContext)

    const title = "Global Object"

    return (
        <ChatRoomRender
            roomId={options.roomId}
            title={title}
            messages={messages}
            socketOptions={options}
            setSelected={setSelected}
        >
            This chat does not reconnect on every render since the connection
            options are declared globally and cannot be reactive.
        </ChatRoomRender>
    )
}

export default function ObjectFixedGlobal() {
    const [messages, setMessages] = useState([])
    const [selected, setSelected] = useState(options.roomId)
    const connectionRef = useRef({})

    const handleSelect = (selected) => {
        options.roomId = selected
        setSelected(selected)
    }

    const onMessage = (receivedMessage) => {
        setMessages((msgs) => [...msgs, receivedMessage])
    }

    if (!(selected in connectionRef.current)) {
        // if we don't have a connection for this room, make one
        connectionRef.current[selected] = createConnection(options)
        connectionRef.current[selected].on("message", (receivedMessage) => {
            onMessage(receivedMessage)
        })
    }

    return (
        <ChatContext.Provider value={[handleSelect, messages]}>
            <ChatRoom />
        </ChatContext.Provider>
    )
}
