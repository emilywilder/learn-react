import React, { useEffect, useState } from "react"

import ShippingFormRender from "./Forms"

function ShippingForm({ country }: { country: string }): React.ReactNode {
    const [cities, setCities] = useState(null)
    // This Effect fetches cities for a country
    useEffect(() => {
        let ignore = false
        fetch(`/api/cities?country=${country}`)
            .then((response) => response.json())
            .then((json) => {
                if (!ignore) {
                    setCities(json)
                }
            })
        return () => {
            ignore = true
        }
    }, [country])

    const [city, setCity] = useState(null)
    const [areas, setAreas] = useState(null)
    // This Effect fetches areas for the selected city
    useEffect(() => {
        if (city) {
            let ignore = false
            fetch(`/api/areas?city=${city}`)
                .then((response) => response.json())
                .then((json) => {
                    if (!ignore) {
                        setAreas(json)
                    }
                })
            return () => {
                ignore = true
            }
        }
    }, [city])

    // ...
    const [fetchingCities, setFetchingCities] = useState(false)
    const [fetchingAreas, setFetchingAreas] = useState(false)

    return (
        <ShippingFormRender
            country={country}
            cities={cities}
            city={city}
            setCity={setCity}
            areas={areas}
            fetchingCities={fetchingCities}
            fetchingAreas={fetchingAreas}
        />
    )
}

export default function NoHook() {
    return <ShippingForm country={"USA"} />
}
