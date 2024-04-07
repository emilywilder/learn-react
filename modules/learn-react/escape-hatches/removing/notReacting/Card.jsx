export function Card({ children }) {
    return (
        <div className="card shadow-xl bg-base-100 w-72">
            <div className="card-body">{children}</div>
        </div>
    )
}

Card.Title = function CardTitle({ children }) {
    return <h1 className="card-title order-first">{children}</h1>
}

Card.Content = function CradContent({ children }) {
    return <p>{children}</p>
}

Card.Actions = function CardActions({ children }) {
    return <div className="card-actions justify-end">{children}</div>
}
