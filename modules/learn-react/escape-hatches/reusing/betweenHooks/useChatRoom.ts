import { experimental_useEffectEvent as useEffectEvent, useEffect } from "react"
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
    const onMessage = useEffectEvent(onReceiveMessage)
    let connection = createConnection(options)

    useEffect(() => {
        connection.connect()
        connection.on("message", (receivedMessage: messageType) =>
            onMessage(receivedMessage)
        )
        return () => connection.disconnect()
    }, [roomId, serverUrl, connection])
    return connection
}
