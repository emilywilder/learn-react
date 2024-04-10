import Lesson from "@/components/Lesson"
import ReadingLesson from "@/components/ReadingLesson"

import MoveToEvent from "./moveToEvent/App"
import Unrelated from "./unrelated/App"
import Calculate from "./calculate/App"
import NotReacting from "./notReacting/App"
import Unintended from "./unintended/App"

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
]
