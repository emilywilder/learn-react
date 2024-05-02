import { JSXElementConstructor } from "react"

export type sublessonType = {
    id: number
    title: string
    component?: JSXElementConstructor<any>
    url?: string
    experimental?: boolean
    usesTailwind?: boolean
}
