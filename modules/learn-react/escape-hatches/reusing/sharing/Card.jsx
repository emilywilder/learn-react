export function Card({ children }) {
    return (
        <div className="card bg-base-100 shadow-xl max-w-[20em] m-4 hover:ring-1 ring-blue">
            {children}
        </div>
    )
}

Card.Control = function CardControl({ children }) {
    return <div className="absolute top-6 right-6">{children}</div>
}

Card.Title = function CardTitle({ children }) {
    return <h1 className="card-title justify-between">{children}</h1>
}

Card.Title.Control = function CardTitleControl({ children }) {
    return <div className="order-last">{children}</div>
}

Card.Description = function CardDescription({ children }) {
    return (
        <>
            <p>{children}</p>
            <br />
        </>
    )
}

Card.Body = function CardBody({ children }) {
    return <div className="card-body">{children}</div>
}

Card.Actions = function CardActions({ children }) {
    return (
        <div className="card-actions justify-between items-center">
            {children}
        </div>
    )
}

Card.Action = function CardAction({ children }) {
    return <div className="card-actions justify-end">{children}</div>
}
