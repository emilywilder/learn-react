import { useEffect } from "react"
import { createConnection } from "./net"

import messageRecvSfx from "/public/sounds/msg-notification-low.ogg"
import useSound from "use-sound"

export function useChatRoom({
    serverUrl,
    roomId,
    setMessages,
}: {
    serverUrl: string
    roomId: number
    setMessages: Function
}) {
    const [playSound] = useSound(messageRecvSfx)

    const options = {
        serverUrl: serverUrl,
        roomId: roomId,
    }
    let connection = createConnection(options)

    useEffect(() => {
        connection.connect()
        connection.on("message", (receivedMessage: Object) => {
            setMessages((msgs: Object[]) => [...msgs, receivedMessage])
            playSound()
        })
        return () => connection.disconnect()
    }, [roomId, serverUrl, setMessages, connection, playSound])
    return connection
}
