const serverUrl = "https://localhost:1234"

function ChatRoom({ roomId }) {
    const [message, setMessage] = useState("")

    useEffect(() => {
        function createOptions() {
            return {
                serverUrl: serverUrl,
                roomId: roomId,
            }
        }

        const options = createOptions()
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, [roomId]) // ✅ All dependencies declared
    // ...
}
