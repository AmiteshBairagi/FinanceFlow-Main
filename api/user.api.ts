import apiClient from "./apiClient"


export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
}

export const getAllUsers = async () : Promise<User[]> => {
    try{
        const endpoint = "/user/all-users"
        const response = await apiClient.get(endpoint);

        if(response && response.data){
            return response.data;
        }

        throw new Error ("Error fetching all users")

    }catch(error : any){
        console.error("error fetching all users",error);
        throw error;
    }
}