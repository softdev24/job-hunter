import axios from 'axios'
import { toast } from 'react-toastify'

const baseURL = 'https://dummyjson.com'
const api = axios.create({ baseURL })

api.interceptors.response.use(
    (response)=>
    {
        toast.error('Keep working!!!')
        return response
    },
    (error)=>{
        const status = error.response.status

        console.log('error.response', error.response)

        if(!error.response){
            // check internet connection
        } else if(status === 400){
            console.log('Page not found')
        }

        return Promise.reject(error)
    }
)

export default api