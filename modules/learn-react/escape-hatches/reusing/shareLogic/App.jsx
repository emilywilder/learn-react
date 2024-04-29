import Repetitive from "./Repetitive"
import Hook from "./Hook"
import { Card } from "./Card"

export default function ShareLogic() {
    return (
        <div className="m-4 flex flex-wrap">
            <Card>
                <Card.Body>
                    <Card.Title>Repetitive</Card.Title>
                    <Card.Description>
                        This example implements the same logic twice for each
                        form.
                    </Card.Description>
                    <Repetitive />
                </Card.Body>
            </Card>
            <Card>
                <Card.Body>
                    <Card.Title>Custom Hook</Card.Title>
                    <Card.Description>
                        This example utilizes a custom hook to implement the
                        form logic once, and shares the logic between both
                        forms.
                    </Card.Description>
                    <Hook />
                </Card.Body>
            </Card>
        </div>
    )
}
