import type { NextApiRequest, NextApiResponse } from "next"
import locationData from "./location_data.json"

const getAreas = (city: string): locationRecord[] =>
    locationData.filter((location: locationRecord) => location.city === city)
// .map((location) => location.area)
// .filter((n, i, arr) => i === arr.indexOf(n))

type locationRecord = {
    id: number
    country: string
    city: string
    area: string
    population: number
}

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<Array<locationRecord>>
) {
    if (req.method !== "GET") {
        res.status(501).json([])
    } else {
        const city: string | void = Array.isArray(req.query.city)
            ? req.query.city[0]
            : req.query.city
        city ? res.status(200).json(getAreas(city)) : res.status(502).json([])
    }
}
