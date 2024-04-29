import { useEffect } from "react"
import { createConnection } from "./net"

export function useChatRoom({
    serverUrl,
    roomId,
}: {
    serverUrl: string
    roomId: number
}) {
    useEffect(() => {
        const options = {
            serverUrl: serverUrl,
            roomId: roomId,
        }
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, [roomId, serverUrl])
}
