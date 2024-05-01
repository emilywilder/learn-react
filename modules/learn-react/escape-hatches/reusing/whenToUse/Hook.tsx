import { useState } from "react"
import useData from "./useData"

function ShippingForm({ country }: { country: string }) {
    const cities = useData(`/api/cities?country=${country}`)
    const [city, setCity] = useState(null)
    const areas = useData(city ? `/api/areas?city=${city}` : null)
    // ...
    return <></>
}

export default function Hook() {
    return <ShippingForm country={"USA"} />
}
