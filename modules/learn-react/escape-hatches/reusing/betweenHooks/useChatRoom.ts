import { useEffect } from "react"
import { createConnection } from "./net"

export function useChatRoom({
    serverUrl,
    roomId,
    setMessages,
}: {
    serverUrl: string
    roomId: number
    setMessages: Function
}) {
    const options = {
        serverUrl: serverUrl,
        roomId: roomId,
    }
    let connection = createConnection(options)
    useEffect(() => {
        connection.connect()
        connection.on("message", (receivedMessage: Object) => {
            setMessages((msgs: Object[]) => [...msgs, receivedMessage])
        })
        return () => connection.disconnect()
    }, [roomId, serverUrl, setMessages, connection])
    return connection
}
