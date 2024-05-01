import React, { MutableRefObject, useEffect, useRef, useState } from "react"
import {
    FakeSocket,
    getServerByUrl,
    messageType,
    servers,
    serverType,
    SocketOptions,
    useSocketItemStore,
} from "./net"
import { Card } from "./Card"

type roomType = {
    id: number
    name: string
}

export const rooms = [
    { id: 0, name: "General" },
    { id: 1, name: "Travel" },
    { id: 2, name: "Music" },
]

const users = [
    { id: 0, name: "Chatbot" },
    { id: 1, name: "Guest" },
]

export function findRoomById(roomId: number) {
    return rooms.find((r) => r.id === Number(roomId))
}

function findUserById(userId: number) {
    return users.find((x) => x.id === userId)
}

type ChatRoomRenderProps = {
    roomId: number
    messages: Array<messageType>
    socket: FakeSocket
    setRoomId: Function
    setServerUrl: Function
}

export function ChatRoomRender({
    roomId,
    messages,
    socket,
    setRoomId,
    setServerUrl,
}: ChatRoomRenderProps): React.ReactNode {
    const getReply: MutableRefObject<boolean> = useRef(false)
    const roomMessages: Array<messageType> = messages.filter(
        (m) =>
            m.roomId === roomId &&
            m.serverId === getServerByUrl(socket.serverUrl)?.id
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

    const handleSelectRoom = (room: roomType, server: serverType) => {
        setRoomId(room.id)
        setServerUrl(server.url)
    }

    return (
        <div>
            <Card>
                <Card.Body>
                    <Card.Title>
                        ChatsApp
                        {setRoomId !== undefined && (
                            <Card.Title.Control>
                                <RoomMenu
                                    socketOptions={socketOptions}
                                    onSelectRoom={handleSelectRoom}
                                />
                            </Card.Title.Control>
                        )}
                    </Card.Title>

                    <Card.Description>
                        You are now connected to the{" "}
                        {getServerByUrl(socket.serverUrl)?.name} server.
                    </Card.Description>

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
        <div className="max-h-60 overflow-auto">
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
    const fromChatbot = user?.id === 0

    return (
        <>
            <div
                className={`chat ${message ? (fromChatbot ? "chat-start" : "chat-end") : "chat-start"}`}
            >
                {!isInGroup && (
                    <div className="chat-header">
                        {user ? user.name : "System"}
                    </div>
                )}
                <div
                    className={`chat-bubble ${message ? !fromChatbot && "chat-bubble-primary text-white" : "chat-bubble-error text-white"}`}
                >
                    {message ? message.message : "Message processing error"}
                </div>
            </div>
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
    socketOptions,
    onSelectRoom,
}: {
    socketOptions: SocketOptions
    onSelectRoom: Function
}) {
    return (
        <details className="dropdown dropdown-bottom">
            <summary className="btn w-24">Rooms</summary>
            <ul className="p-2 shadow menu dropdown-content z-[1] bg-base-100 rounded-box">
                <div className="join join-vertical w-full">
                    {servers.map((server) => (
                        <ServerItem
                            key={server.id}
                            socketOptions={socketOptions}
                            server={server}
                            onSelectRoom={onSelectRoom}
                        />
                    ))}
                </div>
            </ul>
        </details>
    )
}

function ServerItem({
    socketOptions,
    server,
    onSelectRoom,
}: {
    socketOptions: SocketOptions
    server: serverType
    onSelectRoom: Function
}) {
    return (
        <div key={server.id} className="collapse collapse-arrow join-item">
            <input
                type="radio"
                name="my-accordion-2"
                defaultChecked={socketOptions.serverUrl === server.url}
            />
            <div className="collapse-title font-medium">{server.name}</div>
            <div className="collapse-content">
                {rooms.map((room) => (
                    <RoomItem
                        key={`${server.id}:${room.id}`}
                        socketOptions={socketOptions}
                        room={room}
                        server={server}
                        onSelectRoom={onSelectRoom}
                    />
                ))}
            </div>
        </div>
    )
}

function RoomItem({
    socketOptions,
    room,
    server,
    onSelectRoom,
}: {
    socketOptions: SocketOptions
    room: roomType
    server: serverType
    onSelectRoom: Function
}) {
    return (
        <li>
            <a onClick={() => onSelectRoom(room, server)}>
                <ConnectionIndicator
                    socketOptions={{
                        ...socketOptions,
                        roomId: room.id,
                        serverUrl: server.url,
                    }}
                />
                <span>{room.name}</span>
            </a>
        </li>
    )
}
