import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function useFetch(url) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)

    useEffect(() => {
        setLoading(true)
        fetch(url)
        .then(res => res.json())
        .then(data => {
            setData(data)
            toast.success("Successfully!")
        })
        .catch(error => {
            console.log(error);
            setError(true)
            toast.error("Something went wrong")
        })
        .finally(() => {
            setLoading(false)
        })
    }, [])

    return { data, loading, error }
}
