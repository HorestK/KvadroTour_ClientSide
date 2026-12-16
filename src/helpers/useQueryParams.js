import {useSearchParams} from "react-router-dom";
import {useCallback} from 'react'

export default function useQueryParams(){
    const [searchParams, setSearchParams] = useSearchParams()

    const updateParams = useCallback( (updates) =>
        setSearchParams( (prev) => {
            const next = new URLSearchParams(prev)

            Object.entries(updates).forEach( ([key, value]) => {
                if(value === undefined || value === null || value === '') next.delete(key)
                else next.set(key, value)
            })

            return next
        })
    )

    return [updateParams, searchParams]
}
