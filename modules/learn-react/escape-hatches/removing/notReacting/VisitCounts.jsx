import { useState, useEffect, useRef } from "react"
// unable to import as described in the example
import { experimental_useEffectEvent as useEffectEvent } from "react"

// import { createConnection } from "./net"
import { createConnection } from "./net"
import { ChatRoomRender, findRoomById } from "./Chat"

function Chat({ roomId, notificationCount }) {
    // not in example -- start
    const [messages, setMessages] = useState([])
    const connectionRef = useRef(createConnection(roomId))
    const room = findRoomById(roomId)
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
    const logVisit = (roomId, count) =>
        console.log(`Visited ${room.name} chat ${count} times`)
    const title = "Visit Counts"

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={connectionRef.current}
        >
            Welcome to {room.name} chat!
        </ChatRoomRender>
    )
}

export default function VisitCounts({ roomId }) {
    const [counts, setCounts] = useState({ 0: 1 })
    return <Chat roomId={roomId} notificationCount={counts[0]} />
}
