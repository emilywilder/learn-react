import React, { useEffect, useState } from "react"

import ShippingFormRender, { ListboxSelect, Spinner } from "./Forms"
import { locationRecord } from "@/pages/api/areas"

function ShippingForm({
    country,
}: {
    country: string | null
}): React.ReactNode {
    const [cities, setCities] = useState<Array<string> | null>(null)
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

    const [city, setCity] = useState<string | null>(null)
    const [areas, setAreas] = useState<Array<locationRecord> | null>(null)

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

export default function NoHook(): React.ReactNode {
    const [countries, setCountries] = useState<Array<string> | null>(null)
    const [country, setCountry] = useState<string | null>(null)
    const [fetchingCountries, setFetchingCountries] = useState<boolean>(false)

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
                        selected={country || "Select a country"}
                        setSelected={setCountry}
                        fetching={fetchingCountries}
                    />
                ) : (
                    <>
                        <Spinner />
                    </>
                )}
            </div>

            <div className="z-10">
                <ShippingForm key={country} country={country} />
            </div>
        </>
    )
}
