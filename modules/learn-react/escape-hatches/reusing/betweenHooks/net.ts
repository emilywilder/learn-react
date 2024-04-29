import { useSyncExternalStore } from "react"

import { findRoomById } from "./Chat"

let nextId = 0
let socketItems: Array<SocketItem> = []
let listeners: Array<Function> = []

interface SocketOptions {
    serverUrl: string
    roomId: number
}

interface SocketItem {
    id: number
    options: SocketOptions
    socket: FakeSocket
}

function emitChange(): void {
    for (let listener of listeners) {
        listener()
    }
}

export const getSocketItemByOptions = (
    options: SocketOptions
): SocketItem | undefined => {
    return socketItems.find(
        (si) =>
            si.options.roomId === options.roomId &&
            si.options.serverUrl === options.serverUrl
    )
}

export const getSocketByOptions = (
    options: SocketOptions
): FakeSocket | undefined => {
    // debugger
    return getSocketItemByOptions(options)?.socket
}

const makeSocketItem = (options: SocketOptions): SocketItem => {
    const newSocket = new FakeSocket(options)
    return { id: nextId++, options: options, socket: newSocket }
}

export const socketItemStore = {
    addSocketItem(socketItem: SocketItem) {
        socketItems = [...socketItems, socketItem]
        emitChange()
    },

    removeSocketItem(options: SocketOptions): boolean {
        const socketItem = getSocketItemByOptions(options)
        if (socketItem !== undefined) {
            socketItems = socketItems.filter((si) => si.id !== socketItem.id)
            emitChange()
            return true
        } else {
            return false
        }
    },

    subscribe(listener: Function) {
        listeners = [...listeners, listener]
        return () => {
            listeners = listeners.filter((l) => l !== listener)
        }
    },

    getSnapshot() {
        return socketItems
    },
}

export function useSocketItemStore(options: SocketOptions): boolean {
    const getSnapshot = () => {
        return getSocketItemByOptions(options)?.socket.isConnected || false
    }

    const isConnected = useSyncExternalStore(
        socketItemStore.subscribe,
        getSnapshot,
        () => true
    )

    return isConnected
}

export const createConnection = (options: SocketOptions): FakeSocket => {
    const socketItem = getSocketItemByOptions(options)
    if (socketItem !== undefined) {
        return socketItem.socket
    } else {
        const newSocketItem = makeSocketItem(options)
        socketItemStore.addSocketItem(newSocketItem)
        return newSocketItem.socket
    }
}

export class FakeSocket {
    options
    roomId
    serverUrl
    identifier: string = ""
    userId: number = 0
    msgId: number = 0
    callback: Function = console.debug
    connectionCount: number = 0
    sendWelcomeMsg: boolean = true
    isConnected = false

    constructor(options: SocketOptions) {
        this.options = options
        this.roomId = options.roomId
        this.serverUrl = options.serverUrl
    }

    connect() {
        this.isConnected = true
        this.connectionCount += 1
        this.identifier = `${this.serverUrl}/rooms/${this.roomId}`
        console.log(`connected to ${this.identifier}`)
        emitChange()
    }

    disconnect() {
        this.isConnected = false

        console.log(`disconnected from ${this.identifier}`)
        emitChange()
    }

    on(event: string, cb: Function) {
        switch (event) {
            case "message": {
                this.callback = cb
                this.greet()
            }
        }
    }

    greet() {
        if (this.sendWelcomeMsg) {
            const nextMsg = this.createMessage(
                this.userId,
                `Welcome to ${findRoomById(this.roomId)?.name} chat!`
            )
            this.callback(nextMsg)
            this.sendWelcomeMsg = false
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
