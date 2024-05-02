import { useEffect, useState } from "react"

import Card from "./Card"
import { ListboxSelect, Spinner } from "./Forms"

export default function SublessonCard({ title, Sublesson, children }) {
    const [countries, setCountries] = useState()
    const [selected, setSelected] = useState(null)
    const [fetchingCountries, setFetchingCountries] = useState(false)

    useEffect(() => {
        let ignore = false
        fetch("/api/countries")
            .then((response) => response.json())
            .then((json) => {
                if (!ignore) {
                    setCountries(json)
                }
            })
        return () => {
            ignore = true
        }
    }, [])
    console.log(countries)

    return (
        <Card>
            <Card.Title>{title}</Card.Title>
            <Card.Content>
                <p className="tracking-tight md:tracking-normal lg:tracking-wide break-words">
                    {children}
                </p>
                <div className="z-20">
                    {Array.isArray(countries) && countries.length > 0 ? (
                        <ListboxSelect
                            options={countries}
                            selected={selected || "Select a country"}
                            setSelected={setSelected}
                            fetching={fetchingCountries}
                        />
                    ) : (
                        <>
                            <Spinner />
                        </>
                    )}
                </div>

                <div className="z-10">
                    <Sublesson key={selected} country={selected} />
                </div>
            </Card.Content>
        </Card>
    )
}
