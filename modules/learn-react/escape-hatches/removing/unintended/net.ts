import { useSyncExternalStore } from "react"

export const serverUrl: string = "https://localhost:1234"

// Method for using useSyncExternalStore with globals from
// https://javascript.plainenglish.io/usesyncexternalstore-to-manage-global-state-in-react-ac31c7191376

let CHAT_CONNECTIONS: Array<number> = []
const CHAT_CALLBACKS: Array<Function> = []

function addConnection(roomId: number): void {
    CHAT_CONNECTIONS = [...CHAT_CONNECTIONS, roomId]
    notify()
}

function removeConnection(roomId: number): void {
    CHAT_CONNECTIONS = CHAT_CONNECTIONS.filter((id) => id !== roomId)
    notify()
}

function notify(): void {
    CHAT_CALLBACKS.forEach((cb) => cb())
}

export function subscribe(cb: () => void): () => void {
    CHAT_CALLBACKS.push(cb)
    return () => {
        const index: number = CHAT_CALLBACKS.indexOf(cb)
        if (index > -1) {
            CHAT_CALLBACKS.splice(index, 1)
        }
    }
}

export function useConnectionStore(roomId: number): boolean {
    function getSnapshot(): boolean {
        return CHAT_CONNECTIONS.includes(roomId)
    }

    return useSyncExternalStore(
        subscribe,
        getSnapshot, // client
        () => true // server
    )
}

export class FakeSocket {
    roomId
    identifier: string = ""
    msgId: number = 0
    callback: Function | null = null
    connectionCount: number = 0

    constructor(roomId: number) {
        this.roomId = roomId
    }

    connect() {
        addConnection(this.roomId)
        this.connectionCount += 1
        this.identifier = `${serverUrl}/rooms/${this.roomId}`
        console.log(`connected to ${this.identifier}`)
    }

    disconnect() {
        removeConnection(this.roomId)
        console.log(`disconnected from ${this.identifier}`)
    }

    on(event: string, cb: Function) {
        switch (event) {
            case "message": {
                this.callback = cb
            }
        }
    }

    message(userId: number, msg: Object) {
        if (this.callback) {
            this.msgId = this.msgId + 1
            const nextMsg = {
                id: this.msgId,
                userId: userId,
                roomId: this.roomId,
                message: msg,
            }
            this.callback(nextMsg)
        } else {
            console.debug(
                `message: ${JSON.stringify(
                    msg
                )} sent without callback specified`
            )
        }
    }
}

export const createConnection = (roomId: number): FakeSocket =>
    new FakeSocket(roomId)
