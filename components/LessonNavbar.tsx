import { useRouter } from "next/router"
import { JSXElementConstructor, useState } from "react"

import { TbHome } from "react-icons/tb"
import { MdErrorOutline } from "react-icons/md"
import { RxHamburgerMenu } from "react-icons/rx"
import { LuBook } from "react-icons/lu"
import { AiOutlineExperiment } from "react-icons/ai"

import Blank from "@/components/Blank"
import ReadingLesson from "./ReadingLesson"
import Experimental from "./Experimental"

const navbarHeight = "5em"
export const noTailwindClassName = "notailwind ml-4"

export type sublessonType = {
    id: number
    title: string
    component?: JSXElementConstructor<any>
    url?: string
    experimental?: boolean
    usesTailwind?: boolean
}

export default function LessonNavbar({
    lessonName,
    sublessons,
    defaultSelectedId = 0,
}: {
    lessonName: string
    sublessons: Array<sublessonType>
    defaultSelectedId: number
}) {
    const [selectedSublessonId, setSelectedSublessonId] =
        useState(defaultSelectedId)

    const selectedSublesson = sublessons.find(
        (sl) => sl.id === selectedSublessonId
    )

    const loseFocus = () => {
        const elem = document.activeElement
        if (elem instanceof HTMLElement) {
            elem.blur()
        }
    }

    function handleMenuClick(id: number) {
        setSelectedSublessonId(id)
        /* daisyUI uses css focus to open and close the menu
          purposely lose focus when clicked to close the menu */
        loseFocus()
    }

    return (
        <>
            <div className={`h-[${navbarHeight}] z-50`}>
                <div className="navbar bg-base-100 space-x-0">
                    <div className="flex-1 breadcrumbs">
                        <ul>
                            <li>
                                <HomeButton />
                            </li>
                            <li className="normal-case text-xl">
                                {lessonName}
                            </li>
                            {selectedSublesson && (
                                <li>{selectedSublesson.title}</li>
                            )}
                        </ul>
                    </div>
                    <SublessonMenu
                        sublessons={sublessons}
                        selectedSublessonId={selectedSublessonId}
                        onMenuClick={handleMenuClick}
                    />
                </div>
            </div>
            <div className={`h-[calc(100vh-${navbarHeight})] z-10`}>
                {selectedSublesson && (
                    <Sublesson sublesson={selectedSublesson} />
                )}
            </div>
        </>
    )
}

function HomeButton() {
    const router = useRouter()

    function handleHomeClick() {
        router.push("/")
    }

    return (
        <button
            className="btn btn-ghost btn-square"
            onClick={() => handleHomeClick()}
        >
            <TbHome className="size-5" />
        </button>
    )
}

function SublessonMenu({
    sublessons,
    selectedSublessonId,
    onMenuClick,
}: {
    sublessons: Array<sublessonType>
    selectedSublessonId: number
    onMenuClick: (id: number) => void
}) {
    const listSublessons = sublessons.map((sl) => (
        <li key={sl.id}>
            <a
                className={sl.id === selectedSublessonId ? "active" : undefined}
                onClick={() => onMenuClick(sl.id)}
            >
                {sl.title}{" "}
                <p className="flex justify-end">
                    {!sl.component ? <MdErrorOutline /> : undefined}
                    {sl.component === ReadingLesson ? <LuBook /> : undefined}
                    {sl.experimental ? <AiOutlineExperiment /> : undefined}
                </p>
            </a>
        </li>
    ))

    return (
        <>
            {Array.isArray(sublessons) && sublessons.length > 0 ? (
                <div className="flex-none">
                    <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn m-1 btn-ghost">
                            <RxHamburgerMenu className="h-5 w-5" />
                        </label>
                        <ul
                            tabIndex={0}
                            className="dropdown-content z-[100] menu p-2 shadow bg-base-100 rounded-box w-96"
                        >
                            {listSublessons}
                        </ul>
                    </div>
                </div>
            ) : null}
        </>
    )
}

function Sublesson({ sublesson }: { sublesson: sublessonType }) {
    /*
        disable tailwind for components made before its inclusion
        and set a default margain as the content is too left adjusted
        when tailwind is not used.
    */

    const isExperimental = (sublesson: sublessonType) =>
        sublesson && "experimental" in sublesson && sublesson.experimental

    const hasComponent = (sublesson: sublessonType) =>
        sublesson && "component" in sublesson && sublesson.component

    const isReadingLesson = (sublesson: sublessonType) =>
        hasComponent(sublesson) && sublesson.component === ReadingLesson

    function getComponent(sublesson: sublessonType) {
        if (sublesson) {
            if (isExperimental(sublesson)) {
                return <Experimental />
            } else if (hasComponent(sublesson)) {
                if (isReadingLesson(sublesson)) {
                    return "url" in sublesson ? (
                        <ReadingLesson url={sublesson.url} />
                    ) : (
                        <ReadingLesson />
                    )
                } else {
                    return sublesson.component ? (
                        <sublesson.component />
                    ) : (
                        <Blank />
                    )
                }
            } else {
                return <Blank />
            }
        } else return <Blank />
    }

    const usesTailwind = (sublesson: sublessonType) =>
        sublesson && "usesTailwind" in sublesson && !sublesson.usesTailwind

    const className =
        usesTailwind(sublesson) && !isExperimental(sublesson)
            ? noTailwindClassName
            : "h-full"

    return <div className={className}>{getComponent(sublesson)}</div>
}
