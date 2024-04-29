import { createRef, useEffect, useRef, useState } from "react"
import { getSocketByOptions, useSocketItemStore } from "./net"
import { ChatBubble } from "react-daisyui"
import { createContext } from "react"
import { Card } from "./Card"
import { VolumeOn, VolumeOff } from "@/components/svg"

export const ChatContext = createContext()
export const SfxContext = createContext()
export const CountsContext = createContext([])
const replyRef = createRef(false)

function MuteCheckbox({ checked, onToggle }) {
    return (
        <label className="swap swap-rotate">
            <input type="checkbox" onChange={(e) => onToggle(!checked)} />
            <div className="swap-off">
                <VolumeOn />
            </div>
            <div className="swap-on">
                <VolumeOff />
            </div>
        </label>
    )
}

export const chatrooms = [
    { id: 0, name: "General" },
    { id: 1, name: "Travel" },
    { id: 2, name: "Music" },
]

const users = [
    { id: 0, name: "Chatbot" },
    { id: 1, name: "Guest" },
]

export function findRoomById(roomId) {
    return chatrooms.find((r) => r.id === Number(roomId))
}

export const findRoomByName = (name) => chatrooms.find((r) => r.name === name)

function findUserById(userId) {
    return users.find((x) => x.id === userId)
}

export function ChatRoomRender({
    roomId,
    title,
    messages,
    socketOptions,
    setSelected,
    children,
}) {
    const getReply = useRef(replyRef)

    const room = findRoomById(roomId)
    const roomMessages = messages.filter((m) => m.roomId === room.id)
    const msgIds = roomMessages.map((msg) => msg.id)
    const socket = getSocketByOptions(socketOptions)

    function getApiReply() {
        setTimeout(async () => {
            const res = await fetch("/api/magicEightBallChatbot")
            const json = await res.json()

            socket.message(0, json.text)
        }, 1000)
    }

    function findMessageById(msgId) {
        return roomMessages.find((x) => x.id === msgId)
    }

    function messageInGroup(msgId) {
        const message = roomMessages.find((m) => m.id === msgId) || {}
        const prev = roomMessages.find((m) => m.id === msgId - 1) || {}
        return message.userId === prev.userId
    }

    if (getReply.current === true) {
        getApiReply()
        getReply.current = false
    }

    function handleSubmit(text) {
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
                    <Card.Actions>
                        <ChatForm handleSubmit={handleSubmit}>
                            <ReconnectionStatus
                                count={socket.connectionCount - 2} // account for <StrictMode>
                            />
                        </ChatForm>
                    </Card.Actions>
                </Card.Body>
            </Card>
        </div>
    )
}

function ReconnectionStatus({ count }) {
    return (
        <div className="flex space-x-2 items-center">
            {count > 0 && (
                <>
                    <span className="text-stone-400 ">Reconnected</span>
                    {count !== 1 && (
                        <span className="badge badge-primary countdown">
                            {count}
                        </span>
                    )}
                </>
            )}
        </div>
    )
}

function ChatForm({ handleSubmit, children }) {
    const [text, setText] = useState("")

    function handleClick(e) {
        e.preventDefault()
        setText("")
        handleSubmit(text)
    }
    return (
        <form className="space-y-4" onSubmit={(e) => handleClick(e)}>
            <input
                className="input input-bordered"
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

function MessageHistory({ msgIds, findMessageById, messageInGroup }) {
    const scrollRef = createRef(null)

    useEffect(() => {
        scrollRef.current.scrollIntoView({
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

function ChatMessage({ msgId, findMessageById, messageInGroup }) {
    const message = findMessageById(msgId)
    const user = findUserById(message.userId)
    const isInGroup = messageInGroup(message.id)
    return (
        <ChatBubble end={user.id === 0 ? false : true}>
            {!isInGroup && <ChatBubble.Header>{user.name}</ChatBubble.Header>}
            <ChatBubble.Message>{message.message}</ChatBubble.Message>
        </ChatBubble>
    )
}

function ConnectionIndicator({ socketOptions }) {
    const isConnected = useSocketItemStore(socketOptions)

    const tooltipText = isConnected ? "Connected" : "Disconnected"
    const badgeColor = isConnected ? "badge-success" : "badge-error"

    return (
        <div className="tooltip" data-tip={tooltipText}>
            <div className={`badge badge-sm ${badgeColor}`} />
        </div>
    )
}

export function RoomMenu({ setSelected, socketOptions }) {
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
