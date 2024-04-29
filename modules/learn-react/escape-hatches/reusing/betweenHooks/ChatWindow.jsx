import { useRef, useState } from "react"
import { ChatRoomRender } from "./Chat"
import { useChatRoom } from "./useChatRoom"

const serverUrl = "https://localhost:7000"

function ChatRoom({ roomId, setSelected, messages, setMessages }) {
    const serverUrlRef = useRef(serverUrl)

    const connection = useChatRoom({
        serverUrl: serverUrlRef.current,
        roomId: roomId,
        setMessages: setMessages,
    })

    const title = "Custom Hook"

    return (
        <ChatRoomRender
            roomId={roomId}
            title={title}
            messages={messages}
            socket={connection}
            socketOptions={{
                serverUrl: serverUrlRef.current,
                roomId: roomId,
            }}
            setSelected={setSelected}
        >
            This component uses a custom hook to define the chat room
            functionality.
        </ChatRoomRender>
    )
}

export default function ChatWindow() {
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
