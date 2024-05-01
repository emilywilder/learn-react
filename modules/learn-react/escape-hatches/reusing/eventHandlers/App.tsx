import ChatWindow from "./ChatWindow"
import React from "react"

export default function EventHandlers(): React.ReactNode {
    return (
        <div className="h-full flex flex-wrap">
            <ChatWindow />
        </div>
    )
}
