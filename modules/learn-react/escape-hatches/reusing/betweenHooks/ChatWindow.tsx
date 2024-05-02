import { useState } from "react"
import { ChatRoomRender } from "./Chat"
import { useChatRoom } from "./useChatRoom"
import { FakeSocket, messageType } from "./net"

import messageSendSfx from "/public/sounds/message-send.ogg"
import messageRecvSfx from "/public/sounds/message-recv.ogg"
import useSound from "use-sound"

type ChatWindowProps = {
    roomId: number
    setRoomId: Function
    messages: Array<messageType>
    setMessages: Function
}

function ChatRoom({
    roomId,
    setRoomId,
    messages,
    setMessages,
}: ChatWindowProps) {
    const [serverUrl, setServerUrl] = useState("https://localhost:7000")
    const [playRecv] = useSound(messageRecvSfx)
    const [playSend] = useSound(messageSendSfx)

    const connection: FakeSocket = useChatRoom({
        serverUrl: serverUrl,
        roomId: roomId,
        onReceiveMessage: (receivedMessage: messageType) => {
            setMessages((msgs: Array<messageType>) => [
                ...msgs,
                receivedMessage,
            ])
            receivedMessage.userId === 0 ? playRecv() : playSend()
        },
    })

    return (
        <ChatRoomRender
            roomId={roomId}
            messages={messages}
            socket={connection}
            setRoomId={setRoomId}
            setServerUrl={setServerUrl}
        />
    )
}

export default function ChatWindow() {
    const [messages, setMessages] = useState<Array<messageType>>([])
    const [roomId, setRoomId] = useState<number>(0)

    return (
        <ChatRoom
            roomId={roomId}
            setRoomId={setRoomId}
            messages={messages}
            setMessages={setMessages}
        />
    )
}
