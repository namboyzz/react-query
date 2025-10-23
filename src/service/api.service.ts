import type { Book } from "../interfaces/book";
import instance from "../axios/api";
export const getBooks = async ( {resource}:{resource:string})=>{
    const res = await instance.get(`/${resource}`);
    if(res.status !== 200){
        throw new Error('Failed to fetch books');
    }
    return res.data;
}
export const deleteBook = async (id: number) => {
    const res = await instance.delete(`/books/${id}`);
    if(res.status !== 200){
        throw new Error('Failed to delete book');
    }
    return {
        success: true
    }
    
}
export const addBook = async ( {resource, payload}:{resource:string, payload: Book})=>{
    const res = await instance.post(`/${resource}`,payload);
    if(res.status !== 201){
        throw new Error('Failed to add book');
    }
    return res.data;
}
export const editBook = async ({ resource ,payload}:{resource:string, payload: Book})=>{
    const res = await instance.put(`/books/${resource}`,payload);
    if(res.status !== 200){
        throw new Error('Failed to edit book');
    }
    return res.data;
}
export const getById = async ( {resource, id}:{resource:string, id:number})=>{
    const res = await instance.get(`/${resource}/${id}`);
    if(res.status !== 200){
        throw new Error('Failed to fetch book');
    }
    return res.data;
}
