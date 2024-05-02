import { useState, useEffect } from "react"
import toast from "react-hot-toast"

import Button from "./Button"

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
        <Button disabled={!isOnline} onClick={handleSaveClick}>
            {isOnline ? "Save progress" : "Reconnecting..."}
        </Button>
    )
}
