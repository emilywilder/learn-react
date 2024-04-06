import { useState, useEffect } from "react"
// unable to import as described in the example
import { experimental_useEffectEvent as useEffectEvent } from "react"

function Chat({ roomId, notificationCount }) {
    const onVisit = useEffectEvent((visitedRoomId) => {
        logVisit(visitedRoomId, notificationCount)
    })

    useEffect(() => {
        onVisit(roomId)
        // eslint doesn't interpret useEffectEvent correctly
        // eslint-disable-next-line
    }, [roomId]) // ✅ All dependencies declared
    // ...
    const logVisit = () => {}
}

export default Chat
