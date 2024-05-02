import { Toaster } from "react-hot-toast"
import CustomHook from "./CustomHook"

import { Card } from "./Card"

export default function Sharing() {
    return (
        <div className="flex flex-col items-center justify-center h-full">
            <Toaster
                toastOptions={{ position: "top-right" }}
                containerStyle={{ top: 70 }}
            />
            <div className="w-2/3 basis-1/4 place-content-center text-center text-2xl">
                For this example, turn your Internet on or off to allow the
                component to respond to your online status.
            </div>
            <div className="basis-3/4">
                <Card>
                    <Card.Body>
                        <Card.Title>React hook</Card.Title>
                        <Card.Description>
                            This example shows both a dynamic save button and
                            your online status utilizing useSyncExternalStore()
                        </Card.Description>
                        <Card.Actions>
                            <CustomHook />
                        </Card.Actions>
                    </Card.Body>
                </Card>
            </div>
        </div>
    )
}
