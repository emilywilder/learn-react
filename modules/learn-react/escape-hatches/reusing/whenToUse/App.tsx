import React from "react"

import NoHook from "./NoHook"
import Hook from "./Hook"
import { Card } from "./Card"

export default function WhenToUse(): React.ReactNode {
    return (
        <div className="flex flex-row h-full items-center">
            <div className="basis-1/2">
                <div className="flex items-center justify-center">
                    <Card>
                        <Card.Body>
                            <Card.Title>NoHook</Card.Title>
                            <Card.Description>
                                This example is implemented without a custom use
                                hook. The result is some level of code
                                duplicaiton.
                            </Card.Description>
                            <NoHook />
                        </Card.Body>
                    </Card>
                </div>
            </div>
            <div className="basis-1/2">
                <div className="flex items-center justify-center">
                    <Card>
                        <Card.Body>
                            <Card.Title>Hook</Card.Title>
                            <Card.Description>
                                This example is implemented with a custom use
                                hook. This greatly reduces the amount of code
                                duplication.
                            </Card.Description>
                            <Hook />
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </div>
    )
}
