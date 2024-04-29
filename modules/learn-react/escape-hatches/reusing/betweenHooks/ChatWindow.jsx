import { useContext, useEffect, useRef, useState } from "react"

import { createConnection } from "./net"
import { ChatContext, ChatRoomRender } from "./Chat"

const serverUrl = "https://localhost:7000"

function ChatRoom({ roomId }) {
    const [setSelected, messages] = useContext(ChatContext)

    useEffect(() => {
        const options = {
            serverUrl: serverUrl,
            roomId: roomId,
        }
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, [roomId])

    const title = "Custom Hook"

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
            This component uses a custom hook to define the chat room
            functionality.
        </ChatRoomRender>
    )
}

export default function ChatWindow() {
    const [messages, setMessages] = useState([])
    const [selected, setSelected] = useState(0)
    const connectionRef = useRef({})

    if (!(selected in connectionRef.current)) {
        // if we don't have a connection for this room, make one
        const options = {
            serverUrl: serverUrl,
            roomId: selected,
        }
        connectionRef.current[selected] = createConnection(options)
        connectionRef.current[selected].on("message", (receivedMessage) => {
            setMessages((msgs) => [...msgs, receivedMessage])
        })
    }

    return (
        <ChatContext.Provider value={[setSelected, messages]}>
            <ChatRoom roomId={selected} />
        </ChatContext.Provider>
    )
}
