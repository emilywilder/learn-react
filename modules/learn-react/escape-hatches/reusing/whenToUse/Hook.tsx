import React, { useState } from "react"

import useData from "./useData"
import ShippingFormRender, { ListboxSelect, Spinner } from "./Forms"

function ShippingForm({
    country,
}: {
    country: string | null
}): React.ReactNode {
    const [fetchingCities, setFetchingCities] = useState(false)
    const cities = useData(`/api/cities?country=${country}`, setFetchingCities)
    const [city, setCity] = useState<string | null>(null)

    const [fetchingAreas, setFetchingAreas] = useState(false)
    const areas = useData(
        city ? `/api/areas?city=${city}` : null,
        setFetchingAreas
    )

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

export default function Hook(): React.ReactNode {
    const [fetchingCountries, setFetchingCountries] = useState(false)
    const countries = useData("/api/countries", setFetchingCountries)
    const [country, setCountry] = useState<string | null>(null)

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
