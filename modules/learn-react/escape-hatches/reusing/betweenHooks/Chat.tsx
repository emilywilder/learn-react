import React, {
    MutableRefObject,
    ReactNode,
    useEffect,
    useRef,
    useState,
} from "react"
import {
    FakeSocket,
    messageType,
    SocketOptions,
    useSocketItemStore,
} from "./net"
import { ChatBubble } from "react-daisyui"
import { Card } from "./Card"

// export const SfxContext = createContext(true)
// const replyRef = createRef()

export const chatrooms = [
    { id: 0, name: "General" },
    { id: 1, name: "Travel" },
    { id: 2, name: "Music" },
]

const users = [
    { id: 0, name: "Chatbot" },
    { id: 1, name: "Guest" },
]

export function findRoomById(roomId: number) {
    return chatrooms.find((r) => r.id === Number(roomId))
}

function findUserById(userId: number) {
    return users.find((x) => x.id === userId)
}

type ChatRoomRenderProps = {
    roomId: number
    title: string
    messages: Array<messageType>
    socket: FakeSocket
    setSelected: Function
    children: ReactNode
}

export function ChatRoomRender({
    roomId,
    title,
    messages,
    socket,
    setSelected,
    children,
}: ChatRoomRenderProps): React.ReactNode {
    const getReply: MutableRefObject<boolean> = useRef(false)
    const roomMessages: Array<messageType> = messages.filter(
        (m) => m.roomId === roomId
    )
    const msgIds: Array<number> = roomMessages.map((msg) => msg.id)
    const socketOptions: SocketOptions = {
        serverUrl: socket.serverUrl,
        roomId: roomId,
    }

    function getApiReply() {
        setTimeout(async () => {
            const res = await fetch("/api/magicEightBallChatbot")
            const json = await res.json()

            socket.message(0, json.text)
        }, 1000)
    }

    function findMessageById(msgId: number) {
        return roomMessages.find((x) => x.id === msgId)
    }

    function messageInGroup(msgId: number): boolean {
        const message = roomMessages.find((m) => m.id === msgId)
        const prev = roomMessages.find((m) => m.id === msgId - 1)
        return message !== undefined && prev !== undefined
            ? message.userId === prev.userId
            : false
    }

    if (getReply.current) {
        getApiReply()
        getReply.current = false
    }

    function handleSubmit(text: string) {
        socket.message(1, text)
        getReply.current = true
    }

    return (
        <div>
            <Card>
                <Card.Body>
                    <Card.Title>
                        {title}
                        {setSelected !== undefined && (
                            <Card.Title.Control>
                                <RoomMenu
                                    setSelected={setSelected}
                                    socketOptions={socketOptions}
                                />
                            </Card.Title.Control>
                        )}
                    </Card.Title>

                    <Card.Description>{children}</Card.Description>

                    <hr className="w-2/3 h-[2px] mx-auto my-[5px] bg-gray-100 border-0 rounded" />

                    <MessageHistory
                        msgIds={msgIds}
                        findMessageById={findMessageById}
                        messageInGroup={messageInGroup}
                    />
                    <Card.Action>
                        {socket ? (
                            <ChatForm handleSubmit={handleSubmit} />
                        ) : (
                            <p>Loading...</p>
                        )}
                    </Card.Action>
                </Card.Body>
            </Card>
        </div>
    )
}

function ChatForm({
    handleSubmit,
    children,
}: {
    handleSubmit: Function
    children?: React.ReactNode
}) {
    const [text, setText] = useState("")

    function handleClick(event: React.SyntheticEvent) {
        event.preventDefault()
        setText("")
        handleSubmit(text)
    }

    return (
        <form className="w-full space-y-4 " onSubmit={handleClick}>
            <input
                className="w-full input input-bordered"
                placeholder="Type here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
            />
            <div className="flex justify-between items-center">
                <div className="order-first">{children}</div>
                <div className="order-last">
                    <button type="submit" className="btn">
                        Send
                    </button>
                </div>
            </div>
        </form>
    )
}

function MessageHistory({
    msgIds,
    findMessageById,
    messageInGroup,
}: {
    msgIds: Array<number>
    findMessageById: (msgId: number) => messageType | undefined
    messageInGroup: (msgId: number) => boolean
}) {
    const scrollRef: React.LegacyRef<HTMLDivElement> = useRef(null)

    useEffect(() => {
        scrollRef.current?.scrollIntoView({
            block: "nearest",
            behavior: "smooth",
        })
    }, [scrollRef, msgIds])

    return (
        <div className="max-h-40 overflow-auto">
            {msgIds.map((msgId) => (
                <ChatMessage
                    key={msgId}
                    msgId={msgId}
                    findMessageById={findMessageById}
                    messageInGroup={messageInGroup}
                />
            ))}
            <div ref={scrollRef} />
        </div>
    )
}

function ChatMessage({
    msgId,
    findMessageById,
    messageInGroup,
}: {
    msgId: number
    findMessageById: (msgId: number) => messageType | undefined
    messageInGroup: (msgId: number) => boolean
}) {
    const message = findMessageById(msgId)
    const user = message ? findUserById(message.userId) : undefined
    const isInGroup = message ? messageInGroup(message.id) : undefined

    return (
        <>
            {message ? (
                <ChatBubble end={user?.id !== 0}>
                    {!isInGroup && (
                        <ChatBubble.Header>{user?.name}</ChatBubble.Header>
                    )}
                    <ChatBubble.Message>{message.message}</ChatBubble.Message>
                </ChatBubble>
            ) : (
                <ChatBubble>
                    <ChatBubble.Header>System</ChatBubble.Header>
                    <ChatBubble.Message>
                        Message processing error
                    </ChatBubble.Message>
                </ChatBubble>
            )}
        </>
    )
}

function ConnectionIndicator({
    socketOptions,
}: {
    socketOptions: SocketOptions
}) {
    const isConnected = useSocketItemStore(socketOptions)

    const tooltipText = isConnected ? "Connected" : "Disconnected"
    const badgeColor = isConnected ? "badge-success" : "badge-error"

    return (
        <div className="tooltip" data-tip={tooltipText}>
            <div className={`badge badge-sm ${badgeColor}`} />
        </div>
    )
}

export function RoomMenu({
    setSelected,
    socketOptions,
}: {
    setSelected: Function
    socketOptions: SocketOptions
}) {
    return (
        <details className="dropdown dropdown-bottom">
            <summary className="btn w-24">Rooms</summary>
            <ul className="p-2 shadow menu dropdown-content z-[1] bg-base-100 rounded-box">
                {chatrooms.map((room) => (
                    <li key={room.id}>
                        <a onClick={() => setSelected(room.id)}>
                            <ConnectionIndicator
                                socketOptions={{
                                    ...socketOptions,
                                    roomId: room.id,
                                }}
                            />
                            <span>{room.name}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </details>
    )
}
