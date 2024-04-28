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
                        This example shows a button to save progress dynamic to
                        your online status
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
                        This example shows both a dynamic save button and your
                        online status
                    </Card.Description>
                    <Card.Actions>
                        <BarAndButton />
                    </Card.Actions>
                </Card.Body>
            </Card>
        </div>
    )
}
