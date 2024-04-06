import Reconnects from "./Reconnects"
import EffectEvent from "./EffectEvent"
import FunctionDep from "./FunctionDep"
import VisitCounts from "./VisitCounts"

export default function NotReacting() {
    return (
        <>
            <Reconnects />
            <EffectEvent />
            <FunctionDep />
            <VisitCounts />
        </>
    )
}
