import { useEffect } from "react"
import { createConnection, messageType } from "./net"

import messageSendSfx from "/public/sounds/msg-notification-high.ogg"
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
    const [playRecv] = useSound(messageRecvSfx)
    const [playSend] = useSound(messageSendSfx)

    const options = {
        serverUrl: serverUrl,
        roomId: roomId,
    }
    let connection = createConnection(options)

    useEffect(() => {
        connection.connect()
        connection.on("message", (receivedMessage: messageType) => {
            setMessages((msgs: Array<messageType>) => [
                ...msgs,
                receivedMessage,
            ])
            receivedMessage.userId === 0 ? playRecv() : playSend()
        })
        return () => connection.disconnect()
    }, [roomId, serverUrl, setMessages, connection, playRecv, playSend])
    return connection
}
