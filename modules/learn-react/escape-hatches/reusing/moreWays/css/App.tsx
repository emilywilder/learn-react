import { useState } from "react"
import "./welcome.scss"

function Welcome() {
    return (
        <h1 className="learn-react-escape-hatches-reusing-moreWays-css-welcome">
            Welcome
        </h1>
    )
}

export default function CSS() {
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
