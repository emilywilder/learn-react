// Write your custom Hook in this file!
import { useEffect, useState } from "react"

export function useCounter() {
    const [count, setCount] = useState(0)
    useEffect(() => {
        const id = setInterval(() => {
            setCount((c) => c + 1)
        }, 1000)
        return () => clearInterval(id)
    }, [])
    return count
}
