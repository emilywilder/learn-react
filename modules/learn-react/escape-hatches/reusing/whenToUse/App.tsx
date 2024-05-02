import React from "react"

import NoHook from "./NoHook"
import Hook from "./Hook"
import Card from "@/modules/learn-react/escape-hatches/reusing/whenToUse/Card"

export default function WhenToUse(): React.ReactNode {
    return (
        <div className="flex flex-row h-full items-center">
            <div className="basis-1/2">
                <div className="flex items-center justify-center">
                    <Card>
                        <Card.Title>NoHook</Card.Title>
                        <Card.Content>
                            <p className="tracking-tight md:tracking-normal lg:tracking-wide break-words">
                                Lorem Ipsum
                            </p>
                            <NoHook />
                        </Card.Content>
                    </Card>
                </div>
            </div>
            <div className="basis-1/2">
                <div className="flex items-center justify-center">
                    <Card>
                        <Card.Title>Hook</Card.Title>
                        <Card.Content>
                            <p className="tracking-tight md:tracking-normal lg:tracking-wide break-words">
                                Lorem Ipsum
                            </p>
                            <Hook />
                        </Card.Content>
                    </Card>
                </div>
            </div>
        </div>
    )
}
