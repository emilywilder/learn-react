import React, { useRef, useState } from "react"
import { ChatRoomRender } from "./Chat"
import { useChatRoom } from "./useChatRoom"
import { FakeSocket, messageType } from "./net"

const serverUrl = "https://localhost:7000"

type ChatWindowProps = {
    roomId: number
    setSelected: Function
    messages: Array<messageType>
    setMessages: Function
}

function ChatRoom({
    roomId,
    setSelected,
    messages,
    setMessages,
}: ChatWindowProps): React.ReactNode {
    const serverUrlRef: React.MutableRefObject<string> = useRef(serverUrl)

    const connection: FakeSocket = useChatRoom({
        serverUrl: serverUrlRef.current,
        roomId: roomId,
        setMessages: setMessages,
    })

    const title: string = "Custom Hook"

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={connection}
            setSelected={setSelected}
        >
            This component uses a custom hook to define the chat room
            functionality.
        </ChatRoomRender>
    )
}

export default function ChatWindow(): React.ReactNode {
    const [messages, setMessages] = useState([])
    const [selected, setSelected] = useState(0)

    return (
        <ChatRoom
            roomId={selected}
            setSelected={setSelected}
            messages={messages}
            setMessages={setMessages}
        />
    )
}
