import { useState, useEffect, useRef, useContext } from "react"
// unable to import as described in the example
import { experimental_useEffectEvent as useEffectEvent } from "react"

// import { createConnection } from "./net"
import { createConnection } from "./net"
import { ChatRoomRender, CountsContext, ChatContext } from "./Chat"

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
    const [_, logVisit] = useContext(CountsContext)

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={socket}
            notificationCount={notificationCount}
        >
            This chat logs the number of times each room has been visited. It
            avoids the visit count being incrememnted on its value being
            reactive by using useEffectEvent().
        </ChatRoomRender>
    )
}

export default function VisitCounts() {
    const [messages, setMessages] = useState([])
    const [counts, setCounts] = useState({})
    const [selected, setSelected] = useState(0)
    const connectionRef = useRef({})
    if (!(selected in connectionRef.current)) {
        connectionRef.current[selected] = createConnection(selected)
    }

    const onReceiveMessage = (receivedMessage) => {
        setMessages((msgs) => [...msgs, receivedMessage])
    }

    const logVisit = (roomId, count) => {
        setCounts({
            ...counts,
            [roomId]: (count || 0) + 1,
        })
    }

    return (
        <CountsContext.Provider value={[setSelected, logVisit]}>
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
                    notificationCount={counts[selected]}
                />
            </ChatContext.Provider>
        </CountsContext.Provider>
    )
}
