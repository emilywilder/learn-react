import { useContext, useEffect, useRef, useState } from "react"

import { createConnection } from "./net"
import { ChatContext, ChatRoomRender } from "./Chat"

const serverUrl = "https://localhost:7007" // port changed from exmple

function ChatRoom({ getOptions }) {
    const [message, setMessage] = useState("")

    const { roomId, serverUrl } = getOptions()
    useEffect(() => {
        const connection = createConnection({
            roomId: roomId,
            serverUrl: serverUrl,
        })
        connection.connect()
        return () => connection.disconnect()
    }, [roomId, serverUrl]) // ✅ All dependencies declared
    // ...
    const [setSelected, messages] = useContext(ChatContext)

    const title = "FunctionPropsFixedLocalValue"

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socketOptions={getOptions()}
            setSelected={setSelected}
        >
            FunctionPropsFixedLocalValue
        </ChatRoomRender>
    )
}

export default function FunctionPropsFixedLocalValue() {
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
                getOptions={() => {
                    return {
                        serverUrl: serverUrl,
                        roomId: selected,
                    }
                }}
            />
        </ChatContext.Provider>
    )
}

/* to be called form App

<ChatRoom
  roomId={roomId}
  getOptions={() => {
    return {
      serverUrl: serverUrl,
      roomId: roomId
    };
  }}
/>

*/
