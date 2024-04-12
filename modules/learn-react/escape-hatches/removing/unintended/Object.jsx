import { useEffect } from "react"

import { createConnection } from "./net"

const serverUrl = "https://localhost:1234"

function ChatRoom({ roomId }) {
    // ...
    const options = {
        serverUrl: serverUrl,
        roomId: roomId,
    }

    useEffect(() => {
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, [options]) // ✅ All dependencies declared
    // ...
}

export default ChatRoom
