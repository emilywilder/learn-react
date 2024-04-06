import Reconnects from "./Reconnects"
// import EffectEvent from "./EffectEvent"
// import FunctionDep from "./FunctionDep"
// import VisitCounts from "./VisitCounts"

export default function NotReacting() {
    return (
        <div className="h-full flex flex-wrap">
            <Reconnects roomId={0} />
            {/* <EffectEvent />
            <FunctionDep />
            <VisitCounts /> */}
        </div>
    )
}
