import { useState } from "react"

function ShippingForm({ country }) {
    const cities = useData(`/api/cities?country=${country}`)
    const [city, setCity] = useState(null)
    const areas = useData(city ? `/api/areas?city=${city}` : null)
    // ...
}
