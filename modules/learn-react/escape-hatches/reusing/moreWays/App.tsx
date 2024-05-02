import UseEffect from "./useEffect/App"
import { Card } from "./Card"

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
                    <UseEffect />
                </Card.Body>
            </Card>
        </div>
    )
}
