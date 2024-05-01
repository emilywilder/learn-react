import type { NextApiRequest, NextApiResponse } from "next"
import locationData from "./location_data.json"

const cities = locationData.map((location) => location.city)

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse<Array<String>>
) {
    // res.status(200).json('hi')
}
