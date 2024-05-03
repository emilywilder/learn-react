import { Card } from "./Card"

import UseEffect from "./useEffect/App"
import UseFadeIn from "./useFadeIn/App"
import UseAnimationLoop from "./useAnimationLoop/App"
import Class from "./class/App"
import CSS from "./css/App"

export default function MoreWays() {
    /*
        useEffect
        useFadeIn
        useAnimationLoop
        class
        css
    */

    return (
        <div className="flex flex-wrap m-4">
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
            <Card>
                <Card.Body>
                    <Card.Title>Multiple Custom Hooks</Card.Title>
                    <Card.Description>
                        This example uses custom hooks to both control the fade
                        in and control the animation loop.
                    </Card.Description>
                    <UseAnimationLoop experimental={true} />
                </Card.Body>
            </Card>
            <Card>
                <Card.Body>
                    <Card.Title>Class</Card.Title>
                    <Card.Description>
                        This example uses a class to control the fade in
                        animation.
                    </Card.Description>
                    <Class />
                </Card.Body>
            </Card>
            <Card>
                <Card.Body>
                    <Card.Title>CSS</Card.Title>
                    <Card.Description>
                        This example uses CSS to control the fade in animation.
                    </Card.Description>
                    <CSS />
                </Card.Body>
            </Card>
        </div>
    )
}
