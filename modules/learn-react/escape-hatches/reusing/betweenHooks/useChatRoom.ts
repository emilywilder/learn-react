import { useEffect } from "react"
import { createConnection, messageType } from "./net"

export function useChatRoom({
    serverUrl,
    roomId,
    onReceiveMessage,
}: {
    serverUrl: string
    roomId: number
    onReceiveMessage: Function
}) {
    const options = {
        serverUrl: serverUrl,
        roomId: roomId,
    }
    let connection = createConnection(options)

    useEffect(() => {
        connection.connect()
        connection.on("message", (receivedMessage: messageType) =>
            onReceiveMessage(receivedMessage)
        )
        return () => connection.disconnect()
    }, [roomId, serverUrl, connection, onReceiveMessage])
    return connection
}
