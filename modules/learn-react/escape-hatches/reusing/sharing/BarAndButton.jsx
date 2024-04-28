import toast from "react-hot-toast"
import { useOnlineStatus } from "./useOnlineStatus.js"
import Button from "./Button.jsx"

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
        // use <Button> rather than <button> NOT IN EXAMPLE
        <Button disabled={!isOnline} onClick={handleSaveClick}>
            {isOnline ? "Save progress" : "Reconnecting..."}
        </Button>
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
