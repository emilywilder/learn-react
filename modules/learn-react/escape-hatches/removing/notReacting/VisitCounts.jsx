import { useState, useEffect } from "react"
// unable to import as described in the example
import { experimental_useEffectEvent as useEffectEvent } from "react"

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
