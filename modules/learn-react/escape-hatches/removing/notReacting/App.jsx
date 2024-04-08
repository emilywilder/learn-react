import useSound from "use-sound"

// import messageSendSfx from "/public/sounds/msg-notification-high.ogg"
import messageRecvSfx from "/public/sounds/msg-notification-low.ogg"
import { SfxContext } from "./Chat"

import MuteToggle from "./MuteToggle"
import MuteToggleFixed from "./MuteToggleFixed"
import FunctionDep from "./FunctionDep"
import FunctionDepFixed from "./FunctionDepFixed"
// import VisitCounts from "./VisitCounts"

export default function NotReacting() {
    const [playSound] = useSound(messageRecvSfx)

    // for playing a different sound for which user is sending the message
    // const playSound = (msg) => (msg.userId === 0 ? playRecv() : playSend())

    return (
        <div className="h-full flex flex-wrap">
            <SfxContext.Provider value={playSound}>
                <MuteToggle roomId={0} />
                <MuteToggleFixed roomId={0} />
                <FunctionDep roomId={0} />
                <FunctionDepFixed roomId={0} />
                {/* <VisitCounts /> */}
            </SfxContext.Provider>
        </div>
    )
}
