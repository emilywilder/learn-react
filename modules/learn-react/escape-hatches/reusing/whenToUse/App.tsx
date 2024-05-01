import React from "react"

import NoHook from "./NoHook"
import Hook from "./Hook"

export default function WhenToUse(): React.ReactNode {
    return (
        <>
            <NoHook />
            <Hook />
        </>
    )
}
