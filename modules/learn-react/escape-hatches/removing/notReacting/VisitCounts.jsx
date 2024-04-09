import { useState, useEffect, useRef, useContext } from "react"
// unable to import as described in the example
import { experimental_useEffectEvent as useEffectEvent } from "react"

// import { createConnection } from "./net"
import { createConnection } from "./net"
import { ChatRoomRender, logVisit, CountsContext, ChatContext } from "./Chat"

function Chat({ roomId, notificationCount }) {
    // not in example -- start

    const onMessage = useEffectEvent((receivedMessage) => {
        onReceiveMessage(receivedMessage)
    })
    // not in example -- end
    const onVisit = useEffectEvent((visitedRoomId) => {
        logVisit(visitedRoomId, notificationCount)
    })

    useEffect(() => {
        onVisit(roomId)
        // not in example -- start
        const connection = socket
        console.debug(connection)
        connection.connect()
        connection.on("message", (receivedMessage) => {
            onMessage(receivedMessage)
        })
        return () => connection.disconnect()
        // not in example -- end

        // eslint doesn't interpret useEffectEvent correctly
        // eslint-disable-next-line
    }, [roomId]) // ✅ All dependencies declared
    // ...

    const title = "Visit Counts"
    const [messages, onReceiveMessage, socket] = useContext(ChatContext)

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={socket}
        ></ChatRoomRender>
    )
}

export default function VisitCounts() {
    const [messages, setMessages] = useState([])
    const [counts, setCounts] = useState({ 0: 1 })
    const [selected, setSelected] = useState(0)
    const connectionRef = useRef({})
    if (!(selected in connectionRef.current)) {
        connectionRef.current[selected] = createConnection(selected)
    }

    const onReceiveMessage = (receivedMessage) => {
        setMessages((msgs) => [...msgs, receivedMessage])
    }

    const handleChangeRoom = (selected) => {
        setSelected(selected)
    }

    return (
        <CountsContext.Provider value={handleChangeRoom}>
            <ChatContext.Provider
                value={[
                    messages,
                    onReceiveMessage,
                    connectionRef.current[selected],
                ]}
            >
                <Chat
                    key={selected}
                    roomId={selected}
                    notificationCount={counts[0]}
                />
            </ChatContext.Provider>
        </CountsContext.Provider>
    )
}
