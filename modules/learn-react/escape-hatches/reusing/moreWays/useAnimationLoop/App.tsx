import { useRef, useState } from "react"
import { useFadeIn } from "./useFadeIn"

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

    useFadeIn(ref, 1000)

    return (
        <h1 className="welcome" ref={ref} style={welcomeCss}>
            Welcome
        </h1>
    )
}

export default function UseAnimation({ experimental = false }) {
    const [show, setShow] = useState(false)
    return (
        <>
            {experimental && (
                <div className="text-red-500">
                    This app relies on an experimental version of react and has
                    been disabled.
                </div>
            )}
            <button
                className="btn"
                onClick={() => setShow(!show)}
                disabled={experimental}
            >
                {show ? "Remove" : "Show"}
            </button>
            {show && <Welcome />}
        </>
    )
}
