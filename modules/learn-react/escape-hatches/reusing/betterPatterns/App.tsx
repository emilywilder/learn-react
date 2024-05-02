import { Toaster } from "react-hot-toast"

import StatusBar from "./StatusBar"
import SaveButton from "./SaveButton"
import CustomHook from "./CustomHook"

import { Card } from "./Card"

export default function Sharing() {
    return (
        <>
            <div className="p-12 text-2xl text-center justify-center">
                For these examples, turn your Internet on or off to allow the
                components to respond to your online status.
            </div>
            <div className="flex flex-wrap">
                <Toaster
                    toastOptions={{ position: "top-right" }}
                    containerStyle={{ top: 70 }}
                />
                <Card>
                    <Card.Body>
                        <Card.Title>Status Bar</Card.Title>
                        <Card.Description>
                            This example displays your online status
                        </Card.Description>
                        <Card.Actions>
                            <StatusBar />
                        </Card.Actions>
                    </Card.Body>
                </Card>
                <Card>
                    <Card.Body>
                        <Card.Title>Save Button</Card.Title>
                        <Card.Description>
                            This example shows a button to save progress dynamic
                            to your online status
                        </Card.Description>
                        <Card.Action>
                            <SaveButton />
                        </Card.Action>
                    </Card.Body>
                </Card>
                <Card>
                    <Card.Body>
                        <Card.Title>Using a Custom Hook</Card.Title>
                        <Card.Description>
                            This example shows both a dynamic save button and
                            your online status utilizng a custom hook
                        </Card.Description>
                        <Card.Actions>
                            <CustomHook />
                        </Card.Actions>
                    </Card.Body>
                </Card>
            </div>
        </>
    )
}
