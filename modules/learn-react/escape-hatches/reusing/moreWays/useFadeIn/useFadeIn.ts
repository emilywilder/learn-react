import { MutableRefObject, useEffect } from "react"

export function useFadeIn(ref: MutableRefObject<any>, duration: number) {
    useEffect(() => {
        const node: HTMLHeadingElement | null = ref.current

        let startTime: number | null = performance.now()
        let frameId: number | null = null

        function onFrame(now: number) {
            const timePassed = startTime && now - startTime
            const progress = timePassed && Math.min(timePassed / duration, 1)
            onProgress(progress)
            if (progress && progress < 1) {
                // We still have more frames to paint
                frameId = requestAnimationFrame(onFrame)
            }
        }

        function onProgress(progress: number | null) {
            if (node && progress) {
                node.style.opacity = progress.toString()
            }
        }

        function start() {
            onProgress(0)
            startTime = performance.now()
            frameId = requestAnimationFrame(onFrame)
        }

        function stop() {
            frameId && cancelAnimationFrame(frameId)
            startTime = null
            frameId = null
        }

        start()
        return () => stop()
    }, [ref, duration])
}
