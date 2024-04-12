import { useSyncExternalStore } from "react"

import { findRoomById } from "./Chat"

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
    serverUrl
    identifier: string = ""
    userId: number = 0
    msgId: number = 0
    callback: Function = console.debug
    connectionCount: number = 0
    sendWelcomeMsg: boolean = true

    constructor(options: SocketOptions) {
        this.roomId = options.roomId
        this.serverUrl = options.serverUrl
    }

    connect() {
        addConnection(this.roomId)
        this.connectionCount += 1
        this.identifier = `${this.serverUrl}/rooms/${this.roomId}`
        if (this.sendWelcomeMsg) {
            const nextMsg = this.createMessage(
                this.userId,
                `Welcome to ${findRoomById(this.roomId)?.name} chat!`
            )
            this.callback && this.callback(nextMsg)
            this.sendWelcomeMsg = false
        }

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

    createMessage(userId: number, msg: Object) {
        this.msgId += 1
        const nextMsg = {
            id: this.msgId,
            userId: userId,
            roomId: this.roomId,
            message: msg,
        }
        return nextMsg
    }

    message(userId: number, msg: Object) {
        if (this.callback) {
            this.msgId = this.msgId + 1
            const nextMsg = this.createMessage(userId, msg)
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

interface SocketOptions {
    serverUrl: string
    roomId: number
}

interface SocketItem {
    options: SocketOptions
    socket: FakeSocket
}

const SOCKETS: Array<SocketItem> = []

export const getSocketByOptions = (
    options: SocketOptions
): FakeSocket | undefined => {
    return SOCKETS.find(
        (s) =>
            s.options.roomId === options.roomId &&
            s.options.serverUrl === options.serverUrl
    )?.socket
}

export const createConnection = (options: SocketOptions): FakeSocket => {
    const socket = getSocketByOptions(options)
    if (socket !== undefined) {
        return socket
    } else {
        const newSocket = new FakeSocket(options)
        SOCKETS.push({ options: options, socket: newSocket })
        return newSocket
    }
}
