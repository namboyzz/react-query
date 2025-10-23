import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBook } from "../service/api.service";

export const useDelete = ({resource}:{resource:string})=>{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (id: number) => {
            await deleteBook(id);
        },
        onSuccess: ()=>{
            queryClient.invalidateQueries({
                queryKey: [resource]
            })
        }
    })
}