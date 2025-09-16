import { ref, Ref} from 'vue'


interface FetchResponse<T> {
    response: Ref<T | undefined>
    request: () => Promise<void>
}

export  function useFetch<T>(url: string, options?:RequestInit ): FetchResponse<T>{
    const response = ref<T>()

    const request = async () => {
    const res = await fetch(url, options)
    const data = await res.json()
    response.value = data
    }
    return {response, request}
}