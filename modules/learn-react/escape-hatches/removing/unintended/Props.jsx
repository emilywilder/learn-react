function ChatRoom({ options }) {
    const [message, setMessage] = useState("")

    useEffect(() => {
        const connection = createConnection(options)
        connection.connect()
        return () => connection.disconnect()
    }, [options]) // ✅ All dependencies declared
    // ...
}

/* to be called form App

<ChatRoom
  roomId={roomId}
  options={{
    serverUrl: serverUrl,
    roomId: roomId
  }}
/>

*/
