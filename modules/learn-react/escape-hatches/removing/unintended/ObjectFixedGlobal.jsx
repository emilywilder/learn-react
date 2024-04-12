const options = {
    serverUrl: "https://localhost:1234",
    roomId: "music",
}

function ChatRoom() {
    const [message, setMessage] = useState("")

    useEffect(() => {
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, []) // ✅ All dependencies declared
    // ...
}
