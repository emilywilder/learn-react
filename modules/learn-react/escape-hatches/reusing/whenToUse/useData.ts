import { useEffect, useState } from "react"

export default function useData(url: string | null, setFetching: Function) {
    const [data, setData] = useState<any>(null)

    useEffect(() => {
        if (url) {
            let ignore = false
            setFetching(true)
            fetch(url)
                .then((response) => response.json())
                .then((json) => {
                    if (!ignore) {
                        setFetching(false)
                        setData(json)
                    }
                })
            return () => {
                ignore = true
            }
        }
    }, [url, setFetching])

    return data
}
