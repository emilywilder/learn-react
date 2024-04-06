import { useState, useEffect, useEffectEvent } from "react"

function Chat({ roomId, notificationCount }) {
    const onVisit = useEffectEvent((visitedRoomId) => {
        logVisit(visitedRoomId, notificationCount)
    })

    useEffect(() => {
        onVisit(roomId)
    }, [roomId]) // ✅ All dependencies declared
    // ...
}

export default Chat
