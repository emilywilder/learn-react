import Lesson from "@/components/Lesson"
import ReadingLesson from "@/components/ReadingLesson"

import MoveToEvent from "./moveToEvent/App"
import Unrelated from "./unrelated/App"
import Calculate from "./calculate/App"
import NotReacting from "./notReacting/App"
import Unintended from "./unintended/App"
import Challenge1 from "./challenge1/index"
import Challenge2 from "./challenge2/index"
import Challenge3 from "./challenge3/index"
import Challenge4 from "./challenge4/index"

export default function Home() {
    return (
        <Lesson name="Removing Effect Dependencies" sublessons={sublessons} />
    )
}

const sublessons = [
    {
        id: 0,
        title: "Dependencies should match the code",
        component: ReadingLesson,
        url: "https://react.dev/learn/removing-effect-dependencies#dependencies-should-match-the-code",
    },
    {
        id: 1,
        title: "Should this code move to an event handler?",
        component: MoveToEvent,
    },
    {
        id: 2,
        title: "Is your Effect doing several unrelated things?",
        component: Unrelated,
    },
    {
        id: 3,
        title: "Are you reading some state to calculate the next state?",
        component: Calculate,
    },
    {
        id: 4,
        title: "Do you want to read a value without “reacting” to its changes?",
        component: NotReacting,
        experimental: true,
    },
    {
        id: 5,
        title: "Does some reactive value change unintentionally?",
        component: Unintended,
    },
    {
        id: 6,
        title: "Challenge 1 of 4: Fix a resetting interval",
        component: Challenge1,
        usesTailwind: false,
    },
    {
        id: 7,
        title: "Challenge 2 of 4: Fix a retriggering animation",
        component: Challenge2,
        usesTailwind: false,
        experimental: true,
    },
    {
        id: 8,
        title: "Challenge 3 of 4: Fix a reconnecting chat",
        component: Challenge3,
        usesTailwind: false,
    },
    {
        id: 9,
        title: "Challenge 4 of 4: Fix a reconnecting chat, again",
        component: Challenge4,
        usesTailwind: false,
        experimental: true,
    },
]
