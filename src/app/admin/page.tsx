"use client";
import { supabase} from "@/utils/client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";


const page = () => {

const [myuser, setMyuser] = useState<User | null>(null);
const router = useRouter();


const handleSignOut = async () => {

  const data = await supabase.auth.signOut();
  router.refresh();

  router.push('/login');

}


useEffect(() => {
  (async () => {

    const { data : {user } } = await supabase.auth.getUser();

    console.log(user);

   

    if (user) {
       setMyuser(user);


    } else {      
      
      router.push('/login');
    

    }

  })();

},[]);





  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/alien_bg_red.jpg)' }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80" />
      
      {/* Content */}
      <div className="relative z-10">
        <nav className="p-6 bg-black/60 backdrop-blur-md border-b-2 border-red-500/30 flex justify-between items-center">
          {
            myuser && (
              <div className="flex justify-between w-full items-center">
                <div>
                  <h1 className="text-2xl font-bold text-red-400 font-mono tracking-wider">ALIEN COMMAND CENTER</h1>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-red-300 font-mono tracking-wide">
                    AGENT: <span className="text-orange-400">{myuser.email}</span>
                  </span>
                  <button 
                    onClick={handleSignOut}
                    className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-6 py-2 rounded-lg font-mono tracking-wide border-2 border-red-500 hover:from-red-700 hover:to-orange-700 hover:border-red-400 transition-all duration-300"
                  >
                    LOGOUT
                  </button>
                </div>
              </div>
            )
          }
        </nav>

        <section className="min-h-screen p-8">
          {
            myuser ? (
              <div className="max-w-4xl mx-auto">
                <div className="bg-black/50 backdrop-blur-md border-2 border-red-500/30 rounded-xl shadow-2xl p-8">
                  <h1 className="text-4xl font-bold text-red-400 mb-8 text-center font-mono tracking-wider">
                    CLASSIFIED ACCESS GRANTED
                  </h1>
                  
                  {/* Single Dashboard Card */}
                  <div className="flex justify-center">
                    <div className="bg-red-900/30 p-8 rounded-xl border-2 border-red-500/50 max-w-md w-full text-center hover:bg-red-900/50 transition-all duration-300 hover:border-red-400 hover:scale-105">
                      <h3 className="text-2xl font-bold text-red-300 mb-4 font-mono tracking-wide">
                        DATA MANAGEMENT
                      </h3>
                      <p className="text-orange-300 mb-6 font-mono">
                        Access classified alien encounter files
                      </p>
                      <button 
                        onClick={() => router.push('/admin/dashboard')}
                        className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-8 py-4 rounded-lg font-bold font-mono tracking-wider text-lg hover:from-red-700 hover:to-orange-700 transition-all duration-300 border-2 border-red-500 hover:border-red-400 hover:scale-105 shadow-lg hover:shadow-red-500/25"
                      >
                        ENTER DATABASE
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-md mx-auto bg-black/50 backdrop-blur-md border-2 border-red-500/30 rounded-xl shadow-2xl p-8">
                <h2 className="text-3xl font-bold text-red-400 mb-6 text-center font-mono tracking-wider">
                  ACCESS DENIED
                </h2>
                <div className="text-center">
                  <p className="text-red-300 mb-6 font-mono tracking-wide">
                    CLASSIFIED CLEARANCE REQUIRED
                  </p>
                  <button 
                    onClick={() => router.push('/login')}
                    className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-8 py-4 rounded-lg font-bold font-mono tracking-wider hover:from-red-700 hover:to-orange-700 transition-all duration-300 border-2 border-red-500 hover:border-red-400"
                  >
                    REQUEST ACCESS
                  </button>
                </div>
              </div>
            )
          }
        </section>
      </div>
    </div>
  )
}

export default page
