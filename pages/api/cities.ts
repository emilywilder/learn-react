import type { NextApiRequest, NextApiResponse } from "next"
import locationData from "./location_data.json"

const getCities = (country: string): Array<string> =>
    locationData
        .filter((location) => location.country === country)
        .map((location) => location.city)
        .filter((n, i, arr) => i === arr.indexOf(n))

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<Array<String>>
) {
    if (req.method !== "GET") {
        res.status(501).json([])
    } else {
        const country: string | void = Array.isArray(req.query.country)
            ? req.query.country[0]
            : req.query.country
        country
            ? res.status(200).json(getCities(country))
            : res.status(502).json([])
    }
}
