'use client';

import {Edit, Pencil, Trash2} from "lucide-react";
import { getData } from "@/service/data";
import { useQuery } from "@tanstack/react-query";
import { Fragment } from "react/jsx-runtime";
import { useState } from "react";

import ConfirmDelete from "./components/ConfirmDelete";
import PostData from "./components/PostData";
import UpdateData from "./components/UpdateData";



type ModalMode = "delete"| "update" | "post" | null;

const Page = () => {








     const { data,  isLoading } = useQuery({
    queryKey: ["mydata"],
    queryFn: getData,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
     });

    const [openModal, setOpenMode] =  useState<ModalMode>(null);
    const [mId, setMId] = useState<number | null>(0);
    const [imageErrors, setImageErrors] = useState<{[key: number]: boolean}>({});

    const  handleOpenModal = (mode:ModalMode, id?:number) => {
        setMId(id || 0);
        setOpenMode(mode);
    }


  const handleCloseModal = () =>{
            console.log("luk")
            setOpenMode(null);
            setMId(0);
        }

  return (
    <>
    {isLoading ? (
      <div>Loading...</div>
    ) : (
      <>
        <header className='w-full fixed top-0 left-0 bg-gradient-to-r from-black to-gray-900 text-white p-6 shadow-2xl z-50'>
            <div className='flex justify-between items-center max-w-7xl mx-auto'>
                
                {/* Left Side - Back to Admin */}
                <div className='flex items-center space-x-4'>
                    <button 
                        className='px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all duration-300 font-medium'
                        onClick={() => window.location.href = '/admin'}
                    >
                        ← Back to Admin
                    </button>
                </div>

                {/* Center - Title and Create Button */}
                <div className='flex flex-col items-center text-center'>
                    <h1 className='text-2xl font-black tracking-wide mb-3'>ADMIN CONTROL CENTER</h1>
                    <button 
                        className='px-6 py-2 bg-white text-black rounded-full hover:bg-gray-100 transition-all duration-300 font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1'
                        onClick={() => {handleOpenModal("post") }}
                    >
                        ✨ CREATE NEW PERSON
                    </button>
                </div>

                {/* Right Side - Logout */}
                <div className='flex items-center space-x-4'>
                    <button 
                        className='px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-300 font-medium'
                        onClick={() => {
                            // Add logout logic here
                            if (confirm('Are you sure you want to logout?')) {
                                window.location.href = '/';
                            }
                        }}
                    >
                        Logout →
                    </button>
                </div>
            </div>
        </header>

        <div className="bg-gradient-to-br from-gray-50 to-gray-200 min-h-screen">
            <div className="w-full max-w-7xl mx-auto px-6 py-32">
                
                <div className="text-center mb-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">People Directory</h2>
                    <p className="text-gray-600">Manage your team members and contacts</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                    {data && data.map((items:any) => (
                        <Fragment key={items.id}>
                            
                            {/* Compact Person Card */}
                            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-6 transition-all duration-300 hover:-translate-y-2 border border-gray-100 h-fit">
                                
                                <div className="flex flex-col items-center text-center space-y-4">
                                    
                                    {/* Avatar */}
                                    <div className="w-16 h-16 bg-gradient-to-br from-black to-gray-700 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                                        {items.image && items.image.trim() !== "" && !imageErrors[items.id] ? (
                                            <img 
                                                src={items.image.startsWith('http') ? items.image : `/assets/${items.image}`}
                                                alt={`${items.name} ${items.lastname}`}
                                                className="w-full h-full rounded-full object-cover border-3 border-white"
                                                onError={() => {
                                                    console.log("Image failed to load:", items.image);
                                                    setImageErrors(prev => ({...prev, [items.id]: true}));
                                                }}
                                                onLoad={() => console.log("Image loaded successfully:", items.image)}
                                            />
                                        ) : (
                                            <span>
                                                {items.name?.charAt(0)?.toUpperCase()}{items.lastname?.charAt(0)?.toUpperCase()}
                                            </span>
                                        )}
                                    </div>
                                    
                                    {/* Content */}
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-black text-gray-900">
                                            {items.name} {items.lastname}
                                        </h3>
                                        
                                        {items.description && (
                                            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                                                {items.description}
                                            </p>
                                        )}
                                        
                                        <div className="inline-block bg-black text-white px-3 py-1 rounded-full text-xs font-mono">
                                            #{items.id}
                                        </div>
                                    </div>
                                    
                                    {/* Action Buttons */}
                                    <div className="flex space-x-2 pt-2">
                                        <button 
                                            className="group bg-gray-100 hover:bg-black text-gray-700 hover:text-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-md"
                                            onClick={() => { handleOpenModal("post", items.id) }}
                                            title="Duplicate"
                                        >
                                            <Pencil size={16} className="transition-transform group-hover:rotate-12" />
                                        </button>

                                        <button 
                                            className="group bg-gray-100 hover:bg-black text-gray-700 hover:text-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-md"
                                            onClick={() => { handleOpenModal("update", items.id) }}
                                            title="Edit"
                                        >
                                            <Edit size={16} className="transition-transform group-hover:rotate-12" />
                                        </button>

                                        <button 
                                            className="group bg-gray-100 hover:bg-red-500 text-gray-700 hover:text-white p-2.5 rounded-full transition-all duration-300 hover:scale-110 shadow-md"
                                            onClick={() => { handleOpenModal("delete", items.id) }}
                                            title="Delete"
                                        >
                                            <Trash2 size={16} className="transition-transform group-hover:shake" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </Fragment>
                    ))}
                </div>
            </div>
        </div>

    {openModal === "post" && (
        <PostData close={handleCloseModal} />
    )}

    {openModal === "delete" && (
        <ConfirmDelete id={mId} close={handleCloseModal} />
    )}

    {openModal === "update" && (
        <UpdateData id={mId} close={handleCloseModal} />
    )}

      </>
    )}
    </>
  )
}

export default Page
