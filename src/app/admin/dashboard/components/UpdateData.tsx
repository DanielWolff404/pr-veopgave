import TextFields from "@/components/TextFields";
import Button from "@/components/Button";
import { X } from "lucide-react";
import { use, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type Props = {
  close: () => void;
  id: number | null;
};

const UpdateData = ({ close, id }: Props) => {
  if (id === null) return null; 

  const queryClient = useQueryClient();

  const [statusMsg, setStatusMsg] = useState("");

  const [FormData, setFormData] = useState({
    name: "",
    lastname: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    updatePost.mutate({ id, data: FormData });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };


  const { data, isLoading } = useQuery({
    queryKey: ["mydata", id],
    queryFn: async () => {
      const res = await fetch(`/api/supa/${id}`);
      if (!res.ok) throw new Error("Fejl ved hentning af data");
      const json = await res.json();
      return json;
    },
    enabled: !!id, // kun kør når id er sand
  });



  useEffect(() => {
    if (data) {
      const person = data.data ?? data;
      setFormData({
        name: person.name || "",
        lastname: person.lastname || "",
      });
    }
  }, [data]);

  const updatePost = useMutation<
    any,
    Error,
    { id: number; data: { name: string; lastname: string } }


  >({
    mutationFn: async ({ id, data }) => {
      const res = await fetch(`http://localhost:3001/api/supa/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to update data");
      }

      return res.json();
    },
    onSuccess: () => {
      console.log("success update");
      queryClient.invalidateQueries({ queryKey: ["mydata"] });
      setStatusMsg("Data opdateret");
      setTimeout(() => close(), 1000);
    },
    onError: (error: Error) => {
      console.error("Error updating data:", error);
      setStatusMsg(`Fejl ved opdatering: ${error.message}`);
    },
  });

  
  return (
    <section
      role="dialog"
      aria-modal="true"
      className="absolute grid-rows-4 w-2xs bg-white rounded top-40 left-1/2 -translate-x-1/2 text-sm p-4 shadow-2xl"
    >
      <div className="grid grid-col-1 item-center">
        <div className="justify-self-end" onClick={close}>
          <X />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <TextFields
          name="name"
          label="name"
          placeholder="Fornavn"
          value={FormData.name}
          onChange={handleChange}
        />
        <TextFields
          name="lastname"
          label="lastname"
          value={FormData.lastname}
          placeholder="Efternavn"
          onChange={handleChange}
        />

        <span className="text-gray-400 text-sm"></span>

        <Button>Opdater</Button>
      </form>

        <div className="block text-gray-600 text-center mt-2 font-medium text-base" role="status">
            
             {updatePost.isPending
        ? "Opdatere..."
        : statusMsg
        ? statusMsg
            : ""}
             </div>



    </section>
  );
};

export default UpdateData;
