import { useEffect, useState } from "react"
import toast from "react-hot-toast"

export default function SaveButton() {
    const [isOnline, setIsOnline] = useState(true)
    useEffect(() => {
        function handleOnline() {
            setIsOnline(true)
        }

        function handleOffline() {
            setIsOnline(false)
        }

        window.addEventListener("online", handleOnline)
        window.addEventListener("offline", handleOffline)
        return () => {
            window.removeEventListener("online", handleOnline)
            window.removeEventListener("offline", handleOffline)
        }
    }, [])

    function handleSaveClick() {
        console.log("✅ Progress saved")
        toast("✅ Progress saved") // not in example
    }

    return (
        // use <Button> rather than <button> NOT IN EXAMPLE
        <button className="btn" disabled={!isOnline} onClick={handleSaveClick}>
            {isOnline ? "Save progress" : "Reconnecting..."}
        </button>
    )
}
