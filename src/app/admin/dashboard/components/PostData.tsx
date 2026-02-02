"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { X } from "lucide-react";
import TextFields from "@/components/TextFields";
import Button from "@/components/Button";






type Props = {
    close: () => void;
}
type FormData = {
  name: string;
  lastname: string;
  image?: string;
  description?: string;
};




const PostData = ({ close }: Props) => {

const schema = yup.object().shape({
    name: yup.string().required("skriv dit navn"),
    lastname: yup.string().required("skriv dit efternavn"),
    image: yup.string().notRequired(),
    description: yup.string().notRequired(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      name: "",
      lastname: "",
      image: "",
      description: ""
    }
  });


  
    
    

    const queryClient =  useQueryClient();

    const addPerson = useMutation({
        mutationFn: async (newPerson: {name:string, lastname:string, image?:string, description?:string}) => {
            const res = await fetch('/api/supa/post', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newPerson),
            });

            if(!res.ok){ 
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to post data');  
            }
            return res.json();
        },

        onSuccess: () => {
            console.log("success post");
            queryClient.invalidateQueries({ queryKey: ['mydata'] });
            reset();
            setTimeout(() => close(), 1000);
        },

        onError: (error) => {
            console.error("Error posting data:", error);
        }
    });
 
  const onSubmit: SubmitHandler<FormData> = (data) => {
        const payload = {
            name: data.name, 
            lastname: data.lastname,
            image: data.image && data.image.trim() !== "" ? data.image : undefined,
            description: data.description && data.description.trim() !== "" ? data.description : undefined
        };
        
        console.log("Form data:", data);
        console.log("Payload:", payload);
        console.log("Image URL being sent:", payload.image);
        
        addPerson.mutate(payload);
    };


  return (


    <section className="absolute grid-rows-4 w-2xs bg-white rounded top-40 left-1/2 -translate-x-1/2 text-sm pt-2 px-4 pb-4 shadow-2xl">

         <div className="grid grid-col-1 item-center">
            <div className="justify-self-end" onClick={close}><X /></div>
        </div> 

        <h2 className="text-xl font-semibold mb-4 text-center text-gray-700">Tilføj person</h2>

       
            
       <div className="grid grid-col gap-8">

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
           
            <TextFields
                {...register("name")}
                placeholder="Fornavn" 
            />
            <span className="text-red-500 text-xs">{errors.name?.message}</span>
            
            <TextFields
                {...register("lastname")}
                placeholder="Efternavn"
            /> 
            <span className="text-red-500 text-xs">{errors.lastname?.message}</span>

            <TextFields
                {...register("image")}
                placeholder="Billede URL eller filnavn (f.eks. profile.jpg eller https://...)"
            />
            <span className="text-red-500 text-xs">{errors.image?.message}</span>
            <p className="text-xs text-gray-500">Tip: Brug enten fulde URLs (https://...) eller filnavne fra /public/assets/ mappen</p>

            <TextFields
                {...register("description")}
                placeholder="Beskrivelse (valgfrit)"
            />
            <span className="text-red-500 text-xs">{errors.description?.message}</span>

            <Button 
                className={`transition ${addPerson.isPending 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-blue-500 hover:bg-blue-600 cursor-pointer"
                }`} 
                type="submit" 
                disabled={addPerson.isPending}
            > 
                {addPerson.isPending ? "Sender..." : "Send"}
            </Button>
           

         
            

      
    
        

            <div className="mt-4 text-center">
                {addPerson.isSuccess && (<p className="text-green-500 font-medium">Dine data er gemt!</p>)}
                {addPerson.isError && (<p className="text-red-500 font-medium">Der skete en fejl, prøv igen.</p>)}

            </div> 



          
        </form>

       </div>

        
 
    </section>

    
    


    );
};

export default PostData;    