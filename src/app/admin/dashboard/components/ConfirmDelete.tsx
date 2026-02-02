"use client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import React from 'react'


type Props = {
    close: () => void;
    id: number | null;
}






const ConfirmDelete = ({close, id}: Props) => {



const queryClient =  useQueryClient();

const deletePost = useMutation<any, Error, string>({


    mutationFn: async (id: string) => {
        
        const res = await fetch(`http://localhost:3001/api/supa/delete/${id}`,{
        method: 'DELETE',
        });

        if(!res.ok){ throw new Error('Failed to delete data');  }

        return res.json();




    },    
    
    onSuccess: () => {


        console.log("success delete");
        queryClient.invalidateQueries({ queryKey: ['mydata'] });

        setStatusMsg("Post slettet");

        setTimeout(() =>   close(), 1000);

    },

    onError: (error: Error) => {
        console.error("Error deleting post:", error);
        setStatusMsg(`Fejl ved sletning: ${error.message}`);
    }
    

})

const [statusMsg, setStatusMsg] = useState("");









  return (
    <section className="absolute grid-rows-4 w-2xs bg-white rounded top-40 left-1/2 -translate-x-1/2 text-sm p-4 shadow-2xl"
    role="dialog"
    aria-modal="true">
        <p className="mb-10">vil du slette denne post? </p>
        <div className="flex justify-center">

            <div></div>
            <button value={"cancel"}
            onClick={close}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mr-4"
            >
                Annuller
            </button>
            <button
            value={"confirm"}
            onClick={() => deletePost.mutate(String(id))}
            disabled={deletePost.isPending }
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
                Slet
            </button>

       

        </div>

        <div className="block text-gray-600 text-center mt-2 font-medium text-base"
        role="status"> {deletePost.isPending
                ?"sletter..." :
                statusMsg ? 
                statusMsg : "Slet"}



        </div>



            
      
    </section>
  )
}

export default ConfirmDelete
