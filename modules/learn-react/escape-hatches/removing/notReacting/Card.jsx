export function Card({ children }) {
    return (
        <div className="card bg-base-100 shadow-xl w-[20em] m-4 hover:ring-1 ring-blue">
            <div className="card-body">{children}</div>
        </div>
    )
}

Card.Title = function CardTitle({ children }) {
    return <h1 className="card-title order-first">{children}</h1>
}

Card.Description = function CardDescription({ children }) {
    return (
        <>
            <p>{children}</p>
            <br />
        </>
    )
}

Card.Content = function CardContent({ children }) {
    return <>{children}</>
}

Card.Actions = function CardActions({ children }) {
    return <div className="card-actions justify-between">{children}</div>
}
