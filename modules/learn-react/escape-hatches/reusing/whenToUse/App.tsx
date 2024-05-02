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
                            <p className="tracking-tight md:tracking-normal lg:tracking-wide break-words">
                                Lorem Ipsum
                            </p>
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
                            <p className="tracking-tight md:tracking-normal lg:tracking-wide break-words">
                                Lorem Ipsum
                            </p>
                            <Hook />
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </div>
    )
}
