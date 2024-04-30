import React from "react"

type BodyComponent = { children: React.ReactNode }
type ControlComponent = { children: React.ReactNode }
type TitleComponent = { Control: TitleControlComponent } & {
    children: React.ReactNode
}
type TitleControlComponent = { children: React.ReactNode }
type DescriptionComponent = { children: React.ReactNode }
type ActionComponent = { children: React.ReactNode }
type ActionsComponent = { children: React.ReactNode }
type CardComponent = { Body: BodyComponent } & { children: React.ReactNode }

function Control({ children }: ControlComponent) {
    return <div className="absolute top-6 right-6">{children}</div>
}

function Title({ children }: TitleComponent & TitleControlComponent) {
    return <h1 className="card-title justify-between">{children}</h1>
}

function TitleControl({ children }: TitleControlComponent) {
    return <div className="order-last">{children}</div>
}

function Description({ children }: DescriptionComponent) {
    return (
        <>
            <p>{children}</p>
            <br />
        </>
    )
}

function Body({ children }: BodyComponent) {
    return <div className="card-body">{children}</div>
}

function Action({ children }: ActionComponent) {
    return <div className="card-actions justify-end">{children}</div>
}

function Actions({ children }: ActionsComponent) {
    return (
        <div className="card-actions justify-between items-center">
            {children}
        </div>
    )
}

export function Card({ children }: CardComponent) {
    return (
        <div className="card bg-base-100 shadow-xl w-[20em] m-4 hover:ring-1 ring-blue">
            {children}
        </div>
    )
}

Card.Body = Body
Card.Control = Control
Card.Title = Title
Title.Control = TitleControl
Card.Description = Description
Card.Action = Action
Card.Actions = Actions
