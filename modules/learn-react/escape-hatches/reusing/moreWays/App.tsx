import { Card } from "./Card"

import UseEffect from "./useEffect/App"
import UseFadeIn from "./useFadeIn/App"

export default function MoreWays() {
    /*
        useEffect
        useFadeIn
        useAnimationLoop
        class
        css
    */

    return (
        <div>
            <Card>
                <Card.Body>
                    <Card.Title>useEffect</Card.Title>
                    <Card.Description>
                        This example uses a useEffect to control the fade in.
                    </Card.Description>
                    <UseEffect />
                </Card.Body>
            </Card>
            <Card>
                <Card.Body>
                    <Card.Title>Custom Hook</Card.Title>
                    <Card.Description>
                        This example uses a custom hook to control the fade in.
                    </Card.Description>
                    <UseFadeIn />
                </Card.Body>
            </Card>
        </div>
    )
}
