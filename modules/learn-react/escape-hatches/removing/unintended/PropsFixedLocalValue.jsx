function ChatRoom({ options }) {
    const [message, setMessage] = useState("")

    const { roomId, serverUrl } = options
    useEffect(() => {
        const connection = createConnection({
            roomId: roomId,
            serverUrl: serverUrl,
        })
        connection.connect()
        return () => connection.disconnect()
    }, [roomId, serverUrl]) // ✅ All dependencies declared
    // ...
}
