import { Toaster } from "react-hot-toast"

import StatusBar from "./StatusBar"
import SaveButton from "./SaveButton"
import BarAndButton from "./BarAndButton"

import { Card } from "./Card"

export default function Sharing() {
    return (
        <div className="flex flex-wrap">
            <Toaster toastOptions={{ position: "top-right" }} />
            <Card>
                <Card.Body>
                    <Card.Title>Status Bar</Card.Title>
                    <Card.Description>
                        This example displays the online status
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
                        This example shows a dynamic button to save progress
                    </Card.Description>
                    <Card.Actions>
                        <SaveButton />
                    </Card.Actions>
                </Card.Body>
            </Card>
            <Card>
                <Card.Body>
                    <Card.Title>Save Button and Status Bar</Card.Title>
                    <Card.Description>
                        This example shows both a dynamic save button and online
                        status
                    </Card.Description>
                    <Card.Actions>
                        <BarAndButton />
                    </Card.Actions>
                </Card.Body>
            </Card>
        </div>
    )
}
