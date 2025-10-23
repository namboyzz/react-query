import { useMutation } from "@tanstack/react-query"
import type { Book } from "../interfaces/book";
import { editBook } from "../service/api.service";

export const useEdit = ({ resource, id}: { resource: string, id: number | string} )=>{
    return useMutation({
        mutationFn: async (payload: Book) =>
        
          await editBook({ resource, payload: { ...payload, id: Number(id) } as Book }),
        
    })
    
}