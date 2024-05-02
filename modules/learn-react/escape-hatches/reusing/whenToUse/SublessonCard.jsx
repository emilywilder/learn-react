import Card from "./Card"

export default function SublessonCard({ title, Sublesson, children }) {
    return (
        <Card>
            <Card.Title>{title}</Card.Title>
            <Card.Content>
                <p className="tracking-tight md:tracking-normal lg:tracking-wide break-words">
                    {children}
                </p>
                <Sublesson />
            </Card.Content>
        </Card>
    )
}
