import type { NextApiRequest, NextApiResponse } from "next"
import locationData from "./location_data.json"

const getCountries = (): string[] =>
    locationData
        .map((location) => location.country)
        .filter((n, i, arr) => i === arr.indexOf(n))

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<Array<string>>
) {
    if (req.method !== "GET") {
        res.status(501).json([])
    } else {
        res.status(200).json(getCountries())
    }
}
