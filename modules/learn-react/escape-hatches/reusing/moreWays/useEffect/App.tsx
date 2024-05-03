import { useEffect, useRef, useState } from "react"

function Welcome() {
    const ref = useRef(null)
    const welcomeCss: Object = {
        opacity: 0,
        color: "white",
        padding: "50px",
        "text-align": "center",
        "font-size": "50px",
        "background-image":
            "radial-gradient(circle, rgba(63,94,251,1) 0%, rgba(252,70,107,1) 100%)",
    }

    useEffect(() => {
        const duration = 1000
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
    }, [])

    return (
        <h1 className="welcome" ref={ref} style={welcomeCss}>
            Welcome
        </h1>
    )
}

export default function UseEffect() {
    const [show, setShow] = useState(false)
    return (
        <>
            <button className="btn" onClick={() => setShow(!show)}>
                {show ? "Remove" : "Show"}
            </button>
            {show && <Welcome />}
        </>
    )
}
