import { useContext, useEffect, useRef, useState } from "react"

import { createConnection, getSocketByOptions } from "./net"
import { ChatContext, ChatRoomRender } from "./Chat"

const serverUrl = "https://localhost:7001"

function ChatRoom({ roomId }) {
    // ...
    const options = {
        serverUrl: serverUrl,
        roomId: roomId,
    }
    const socket = getSocketByOptions(options)

    useEffect(() => {
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, [options]) // ✅ All dependencies declared
    // ...
    const [setSelected, messages] = useContext(ChatContext)

    const title = "Object"

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={socket}
            setSelected={setSelected}
        >
            Ipsum Lorem
        </ChatRoomRender>
    )
}

export default function Object() {
    const [messages, setMessages] = useState([])
    const [selected, setSelected] = useState(0)
    const connectionRef = useRef({})

    const onMessage = (receivedMessage) => {
        setMessages((msgs) => [...msgs, receivedMessage])
    }

    if (!(selected in connectionRef.current)) {
        // if we don't have a connection for this room, make one
        connectionRef.current[selected] = createConnection({
            serverUrl: serverUrl,
            roomId: selected,
        })
        const connection = connectionRef.current[selected]
        // since we have what we need to specify the message
        // handling here, set the 'message' handler
        connection.on("message", (receivedMessage) => {
            onMessage(receivedMessage)
        })
        // create initial hello message
        connection.message(0, "Hello!")
    }

    return (
        <ChatContext.Provider value={[setSelected, messages]}>
            <ChatRoom roomId={selected} />
        </ChatContext.Provider>
    )
}
