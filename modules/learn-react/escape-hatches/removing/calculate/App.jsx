import NewObject from "./newObject"
import UpdaterFunc from "./updaterFunc"

export default function Calculate() {
    return (
        <div className="h-full flex flex-wrap">
            <NewObject roomId={0} />
            <UpdaterFunc roomId={0} />
        </div>
    )
}
