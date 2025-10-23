import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Book } from "../interfaces/book";
import { addBook } from "../service/api.service";

export const useAdd = ({resource}:{resource:string})=>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (payload: Book) => {
            await addBook( {resource, payload} );
        },
        onSuccess: ()=>{
            queryClient.invalidateQueries({
                queryKey: [resource]
            })
        }

    })
}