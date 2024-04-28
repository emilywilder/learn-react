import toast from "react-hot-toast"
import { useOnlineStatus } from "./useOnlineStatus.js"

function StatusBar() {
    const isOnline = useOnlineStatus()
    return <h1>{isOnline ? "✅ Online" : "❌ Disconnected"}</h1>
}

function SaveButton() {
    const isOnline = useOnlineStatus()

    function handleSaveClick() {
        console.log("✅ Progress saved")
        toast("✅ Progress saved") // not in example
    }

    return (
        <button disabled={!isOnline} onClick={handleSaveClick}>
            {isOnline ? "Save progress" : "Reconnecting..."}
        </button>
    )
}

export default function App() {
    return (
        <>
            <SaveButton />
            <StatusBar />
        </>
    )
}
