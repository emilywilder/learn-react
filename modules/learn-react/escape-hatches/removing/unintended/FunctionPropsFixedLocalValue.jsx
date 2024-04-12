function ChatRoom({ getOptions }) {
    const [message, setMessage] = useState("")

    const { roomId, serverUrl } = getOptions()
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

/* to be called form App

<ChatRoom
  roomId={roomId}
  getOptions={() => {
    return {
      serverUrl: serverUrl,
      roomId: roomId
    };
  }}
/>

*/
