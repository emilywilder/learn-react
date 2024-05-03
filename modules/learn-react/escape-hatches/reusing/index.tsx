import { sublessonType } from "@/types/components"
import Lesson from "@/components/Lesson"
import ReadingLesson from "@/components/ReadingLesson"

import Sharing from "./sharing/App"
import ShareLogic from "./shareLogic/App"
import BetweenHooks from "./betweenHooks/App"
import EventHandlers from "./eventHandlers/App"
import WhenToUse from "./whenToUse/App"
import BetterPatterns from "./betterPatterns/App"
import MoreWays from "./moreWays/App"
import Challenge1 from "./challenge1/index"
import Challenge2 from "./challenge2/index"
import Challenge3 from "./challenge3/index"
import Challenge4 from "./challenge4/index"
import Challenge5 from "./challenge5/index"

export default function Home() {
    return (
        <Lesson
            name="Reusing Logic with Custom Hooks"
            sublessons={sublessons}
        />
    )
}

const sublessons: Array<sublessonType> = [
    {
        id: 0,
        title: "Custom Hooks: Sharing logic between components",
        component: Sharing,
    },
    {
        id: 2,
        title: "Hook names always start with use",
        component: ReadingLesson,
        url: "https://react.dev/learn/reusing-logic-with-custom-hooks#hook-names-always-start-with-use",
    },
    {
        id: 3,
        title: "Custom Hooks let you share stateful logic, not state itself",
        component: ShareLogic,
    },
    {
        id: 4,
        title: "Passing reactive values between Hooks",
        component: BetweenHooks,
        experimental: true,
    },
    {
        id: 5,
        title: "Passing event handlers to custom Hooks",
        component: EventHandlers,
    },
    {
        id: 6,
        title: "When to use custom Hooks",
        component: WhenToUse,
    },
    {
        id: 7,
        title: "Custom Hooks help you migrate to better patterns",
        component: BetterPatterns,
    },
    {
        id: 8,
        title: "There is more than one way to do it",
        component: MoreWays,
    },
    {
        id: 9,
        title: "Challenge 1 of 5: Extract a useCounter Hook",
        component: Challenge1,
        usesTailwind: false,
    },
    {
        id: 10,
        title: "Challenge 2 of 5: Make the counter delay configurable",
        component: Challenge2,
        usesTailwind: false,
    },
    {
        id: 11,
        title: "Challenge 3 of 5: Extract useInterval out of useCounter",
        component: Challenge3,
        usesTailwind: false,
    },
    {
        id: 12,
        title: "Challenge 4 of 5: Fix a resetting interval",
        component: Challenge4,
        usesTailwind: false,
        experimental: true,
    },
    {
        id: 13,
        title: "Challenge 5 of 5: Implement a staggering movement",
        component: Challenge5,
        usesTailwind: false,
    },
]
