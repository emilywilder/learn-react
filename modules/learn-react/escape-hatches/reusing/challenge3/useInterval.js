// Write your Hook here!
import { useEffect } from "react"

export function useInterval(handler, delay) {
    useEffect(() => {
        const id = setInterval(handler, delay)
        return () => clearInterval(id)
    }, [delay])
}
