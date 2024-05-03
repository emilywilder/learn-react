import { experimental_useEffectEvent as useEffectEvent, useEffect } from "react"

export function useInterval(onTick, delay) {
    const handleTick = useEffectEvent(onTick)
    
    useEffect(() => {
        const id = setInterval(handleTick, delay)
        return () => {
            clearInterval(id)
        }
    }, [delay])
}
