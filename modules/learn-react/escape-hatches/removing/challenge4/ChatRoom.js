import { useState, useEffect } from "react"
import { experimental_useEffectEvent as useEffectEvent } from "react"

import {
    createEncryptedConnection,
    createUnencryptedConnection,
} from "./chat.js"
import { showNotification } from "./notifications.js"

export default function ChatRoom({ roomId, isEncrypted, isDark }) {
    const onMessage = useEffectEvent((msg) => {
        showNotification("New message: " + msg, isDark ? "dark" : "light")
    })

    useEffect(() => {
        const createConnection = () => {
            const options = {
                serverUrl: "https://localhost:1234",
                roomId: roomId,
            }
            if (isEncrypted) {
                return createEncryptedConnection(options)
            } else {
                return createUnencryptedConnection(options)
            }
        }

        const connection = createConnection()
        connection.on("message", (msg) => onMessage(msg))
        connection.connect()
        return () => connection.disconnect()
        // eslint doesn't correctly interpret useEffectEvent()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [roomId, isEncrypted])

    return <h1>Welcome to the {roomId} room!</h1>
}
