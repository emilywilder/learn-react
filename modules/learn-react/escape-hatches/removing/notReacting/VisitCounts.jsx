import { useState, useEffect, useRef } from "react"
// unable to import as described in the example
import { experimental_useEffectEvent as useEffectEvent } from "react"

// import { createConnection } from "./net"
import { createConnection } from "./net"
import { ChatRoomRender, logVisit, CountsContext } from "./Chat"

function Chat({ roomId, notificationCount }) {
    // not in example -- start
    const [messages, setMessages] = useState([])
    const connectionRef = useRef(createConnection(roomId))
    // not in example -- end
    const onVisit = useEffectEvent((visitedRoomId) => {
        logVisit(visitedRoomId, notificationCount)
    })

    useEffect(() => {
        onVisit(roomId)
        // not in example -- start
        const connection = connectionRef.current
        connection.connect()
        connection.on("message", (receivedMessage) => {
            setMessages((msgs) => [...msgs, receivedMessage])
        })
        return () => connection.disconnect()
        // not in example -- end

        // eslint doesn't interpret useEffectEvent correctly
        // eslint-disable-next-line
    }, [roomId]) // ✅ All dependencies declared
    // ...

    const title = "Visit Counts"

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={connectionRef.current}
        ></ChatRoomRender>
    )
}

export default function VisitCounts() {
    const [counts, setCounts] = useState({ 0: 1 })
    const [selected, setSelected] = useState(0)

    return (
        <CountsContext.Provider value={setSelected}>
            <Chat
                key={selected}
                roomId={selected}
                notificationCount={counts[0]}
            />
        </CountsContext.Provider>
    )
}
