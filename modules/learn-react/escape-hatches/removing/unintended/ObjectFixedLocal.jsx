const serverUrl = "https://localhost:1234"

function ChatRoom({ roomId }) {
    const [message, setMessage] = useState("")

    useEffect(() => {
        const options = {
            serverUrl: serverUrl,
            roomId: roomId,
        }
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, [roomId]) // ✅ All dependencies declared
    // ...
}
