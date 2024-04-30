import React from "react"

function Control({ children }: { children: React.ReactNode }) {
    return <div className="absolute top-6 right-6">{children}</div>
}

function Title({ children }: { children: React.ReactNode }) {
    return <h1 className="card-title justify-between">{children}</h1>
}

function TitleControl({ children }: { children: React.ReactNode }) {
    return <div className="order-last">{children}</div>
}

function Description({ children }: { children: React.ReactNode }) {
    return (
        <>
            <p>{children}</p>
            <br />
        </>
    )
}

function Body({ children }: { children: React.ReactNode }) {
    return <div className="card-body">{children}</div>
}

function Action({ children }: { children: React.ReactNode }) {
    return <div className="card-actions justify-end">{children}</div>
}

function Actions({ children }: { children: React.ReactNode }) {
    return (
        <div className="card-actions justify-between items-center">
            {children}
        </div>
    )
}

export function Card({ children }: { children: React.ReactNode }) {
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
