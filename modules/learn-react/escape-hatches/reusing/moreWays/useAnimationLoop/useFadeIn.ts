import {
    experimental_useEffectEvent as useEffectEvent,
    MutableRefObject,
    useEffect,
    useState,
} from "react"

export function useFadeIn(ref: MutableRefObject<any>, duration: number) {
    const [isRunning, setIsRunning] = useState(true)

    useAnimationLoop(isRunning, (timePassed: number) => {
        const progress = Math.min(timePassed / duration, 1)
        ref.current.style.opacity = progress
        if (progress === 1) {
            setIsRunning(false)
        }
    })
}

function useAnimationLoop(isRunning: boolean, drawFrame: Function) {
    const onFrame = useEffectEvent(drawFrame)

    useEffect(() => {
        if (!isRunning) {
            return
        }

        const startTime: number | null = performance.now()
        let frameId: number | null = null

        function tick(now?: number) {
            const timePassed =
                startTime && now ? startTime && now - startTime : 0
            onFrame(timePassed)
            frameId = requestAnimationFrame(tick)
        }

        tick()
        return () => {
            frameId && cancelAnimationFrame(frameId)
        }
    }, [isRunning, onFrame])
}
