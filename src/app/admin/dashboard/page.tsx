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
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/alien_bg_red.jpg)' }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/85" />
      
      {/* Content */}
      <div className="relative z-10">
        {isLoading ? (
          <div className="min-h-screen flex items-center justify-center">
            <div className="bg-black/60 backdrop-blur-md border-2 border-red-500/30 rounded-xl p-8">
              <div className="flex items-center space-x-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500"></div>
                <span className="text-red-400 font-mono tracking-wider">LOADING CLASSIFIED DATA...</span>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <header className='w-full fixed top-0 left-0 bg-black/80 backdrop-blur-md border-b-2 border-red-500/30 text-white p-4 shadow-2xl z-50 '>
                <div className='flex justify-between items-center max-w-7xl mx-auto'>
                    
                    {/* Left Side - Back to Admin */}
                    <div className='flex items-center space-x-4'>
                        <button 
                            className='px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white rounded-lg transition-all duration-300 font-mono tracking-wide border border-red-500 hover:border-red-400 text-sm'
                            onClick={() => window.location.href = '/admin'}
                        >
                            ← RETURN TO BASE
                        </button>
                    </div>

                    {/* Center - Title and Create Button */}
                    <div className='flex flex-col items-center text-center'>
                        <h1 className='text-xl font-bold tracking-wider mb-2 text-red-400 font-mono'>ALIEN DATABASE</h1>
                        <button 
                            className='px-6 py-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-lg transition-all duration-300 font-mono tracking-wider border border-orange-500 hover:border-orange-400 hover:scale-105 shadow-lg hover:shadow-orange-500/25 text-sm'
                            onClick={() => {handleOpenModal("post") }}
                        >
                            + ADD NEW SUBJECT
                        </button>
                    </div>

                    {/* Right Side - Logout */}
                    <div className='flex items-center space-x-4'>
                        <button 
                            className='px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-red-600 hover:to-red-700 text-white rounded-lg transition-all duration-300 font-mono tracking-wide border border-gray-600 hover:border-red-500 text-sm'
                            onClick={() => {
                                if (confirm('CONFIRM LOGOUT FROM CLASSIFIED SYSTEM?')) {
                                    window.location.href = '/';
                                }
                            }}
                        >
                            LOGOUT →
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="min-h-screen pt-5">
                <div className="w-full max-w-7xl mx-auto px-6 py-24">
                    
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-red-400 mb-4 font-mono tracking-wider">CLASSIFIED SUBJECTS</h2>
                        <p className="text-orange-300 text-lg font-mono">Access restricted alien encounter database</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                        {data && data.map((items:any) => (
                            <Fragment key={items.id}>
                                
                                {/* Alien-themed Subject Card */}
                                <div className="bg-black/60 backdrop-blur-md border-2 border-red-500/30 rounded-xl shadow-2xl hover:shadow-red-500/25 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-red-500/60 hover:bg-black/70">
                                    
                                    <div className="flex flex-col items-center text-center space-y-6">
                                        
                                        {/* Subject Image/Avatar */}
                                        <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-orange-600 border-2 border-red-500 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg relative overflow-hidden">
                                            {items.image && items.image.trim() !== "" && !imageErrors[items.id] ? (
                                                <img 
                                                    src={items.image.startsWith('http') ? items.image : `/assets/${items.image}`}
                                                    alt={`Subject: ${items.name}`}
                                                    className="w-full h-full rounded-full object-cover"
                                                    onError={() => {
                                                        console.log("Image failed to load:", items.image);
                                                        setImageErrors(prev => ({...prev, [items.id]: true}));
                                                    }}
                                                />
                                            ) : (
                                                <span className="font-mono">
                                                    {items.name?.charAt(0)?.toUpperCase()}{items.lastname?.charAt(0)?.toUpperCase() || '?'}
                                                </span>
                                            )}
                                        </div>
                                        
                                        {/* Subject Info */}
                                        <div className="space-y-3 w-full">
                                            <h3 className="text-xl font-bold text-red-300 font-mono tracking-wide">
                                                {items.name} {items.lastname || 'UNKNOWN'}
                                            </h3>
                                            
                                            {/* Subject ID */}
                                            <div className="inline-block bg-gradient-to-r from-red-600 to-orange-600 text-white px-4 py-2 rounded-lg text-sm font-mono tracking-wider border border-red-500">
                                                SUBJECT #{items.id.toString().padStart(3, '0')}
                                            </div>
                                            
                                            {/* Description */}
                                            {items.paragraph && (
                                                <p className="text-orange-300 text-sm leading-relaxed font-mono bg-red-900/20 p-3 rounded border border-red-500/30">
                                                    {items.paragraph}
                                                </p>
                                            )}
                                        </div>
                                        
                                        {/* Action Controls */}
                                        <div className="flex space-x-2 pt-4 w-full justify-center">
                                            <button 
                                                className="group bg-orange-600/80 hover:bg-orange-500 text-white p-3 rounded-lg transition-all duration-300 hover:scale-110 border border-orange-500 hover:border-orange-400 font-mono text-xs tracking-wide"
                                                onClick={() => { handleOpenModal("post", items.id) }}
                                                title="DUPLICATE SUBJECT"
                                            >
                                                <Pencil size={16} className="transition-transform group-hover:rotate-12" />
                                            </button>

                                            <button 
                                                className="group bg-blue-600/80 hover:bg-blue-500 text-white p-3 rounded-lg transition-all duration-300 hover:scale-110 border border-blue-500 hover:border-blue-400 font-mono text-xs tracking-wide"
                                                onClick={() => { handleOpenModal("update", items.id) }}
                                                title="MODIFY DATA"
                                            >
                                                <Edit size={16} className="transition-transform group-hover:rotate-12" />
                                            </button>

                                            <button 
                                                className="group bg-red-600/80 hover:bg-red-500 text-white p-3 rounded-lg transition-all duration-300 hover:scale-110 border border-red-500 hover:border-red-400 font-mono text-xs tracking-wide"
                                                onClick={() => { handleOpenModal("delete", items.id) }}
                                                title="TERMINATE RECORD"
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

            {/* Modals */}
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
      </div>
    </div>
  )
}

export default Page
