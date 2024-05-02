import React, { useEffect, useState } from "react"

import ShippingFormRender, { ListboxSelect, Spinner } from "./Forms"

function ShippingForm({
    country,
}: {
    country: string | null
}): React.ReactNode {
    const [cities, setCities] = useState(null)
    // This Effect fetches cities for a country
    useEffect(() => {
        let ignore = false
        setFetchingCities(true)
        fetch(`/api/cities?country=${country}`)
            .then((response) => response.json())
            .then((json) => {
                if (!ignore) {
                    setFetchingCities(false)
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
            setFetchingAreas(true)
            fetch(`/api/areas?city=${city}`)
                .then((response) => response.json())
                .then((json) => {
                    if (!ignore) {
                        setFetchingAreas(false)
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
    const [countries, setCountries] = useState([])
    const [selected, setSelected] = useState(null)
    const [fetchingCountries, setFetchingCountries] = useState(false)

    useEffect(() => {
        let ignore = false
        setFetchingCountries(true)
        fetch("/api/countries")
            .then((response) => response.json())
            .then((json) => {
                if (!ignore) {
                    setFetchingCountries(false)
                    setCountries(json)
                }
            })
        return () => {
            ignore = true
        }
    }, [])

    return (
        <>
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
                <ShippingForm key={selected} country={selected} />
            </div>
        </>
    )
}
