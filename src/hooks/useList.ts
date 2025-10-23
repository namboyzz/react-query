import { useQuery } from "@tanstack/react-query";
import { getBooks } from "../service/api.service";
import type { Book } from "../interfaces/book";

export const useList = ({resource}:{resource:string})=>{
    return useQuery({
        queryKey: [resource],
        queryFn: async ()=>{
            const data = await getBooks( {resource} );
            return data.map( (item: Book) => ({
                key: item.id,
                ...item,
            }) );
        }
    })

    
}