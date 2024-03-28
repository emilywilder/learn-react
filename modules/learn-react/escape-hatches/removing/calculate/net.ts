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

class FakeSocket {
    _connect: Function | null = null
    _disconnect: Function | null = null
    _on: Function | null = null
    _onMessage: Function | null = null

    get connect(): Function | null {
        return this._connect
    }

    set connect(newConnect: Function) {
        this._connect = newConnect
    }

    get disconnect(): Function | null {
        return this._disconnect
    }

    set disconnect(newDisconnect: Function) {
        this._disconnect = newDisconnect
    }

    get on(): Function | null {
        return this._on
    }

    set on(newOn: Function) {
        this._on = newOn
    }

    get onMessage(): Function | null {
        return this._onMessage
    }

    set onMessage(newOnMessage: Function) {
        this._onMessage = newOnMessage
    }
}

const socket = new FakeSocket()

export function getSocket(): FakeSocket {
    return socket
}

export function createConnection(): FakeSocket {
    const roomId = 0
    const identifier = `${serverUrl}/rooms/${roomId}`

    socket.connect = () => {
        addConnection(roomId)
        console.log(`connected to ${identifier}`)
    }

    socket.disconnect = () => {
        removeConnection(roomId)
        console.log(`disconnected from ${identifier}`)
    }

    socket.on = (event: string, cb: Function) => {
        switch (event) {
            case "message": {
                socket.onMessage = cb
            }
        }
    }

    return socket
}
