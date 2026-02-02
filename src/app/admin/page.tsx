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
    <>

    <nav className="p-5 bg-gray-200 flex justify-between items-center">
      {
        myuser && (

          <div className="flex justify-end">
            <div>
              <span className="mr-4">Welcome, {myuser.email}</span>
              <button 
                onClick={handleSignOut}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Sign Out
              </button>



            </div>

          </div>

        )
      }

    </nav>

    <section className="min-h-screen bg-gray-100 p-8">
      {
        myuser ? (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">User Management</h3>
                  <p className="text-blue-600">Manage users and permissions</p>
                  <button 
                    onClick={() => router.push('/admin/dashboard')}
                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                  >
                    Go to Dashboard
                  </button>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">Content Management</h3>
                  <p className="text-green-600">Edit website content and pages</p>
                  <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
                    Manage Content
                  </button>
                </div>

                <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                  <h3 className="text-lg font-semibold text-purple-800 mb-2">Settings</h3>
                  <p className="text-purple-600">Configure system settings</p>
                  <button className="mt-4 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition">
                    Settings
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Stats</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">24</div>
                    <div className="text-sm text-gray-600">Total Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">156</div>
                    <div className="text-sm text-gray-600">Page Views</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">12</div>
                    <div className="text-sm text-gray-600">Active Sessions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">3</div>
                    <div className="text-sm text-gray-600">Pending Tasks</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Admin Login Required</h2>
            <div className="text-center">
              <p className="text-gray-600 mb-6">You need to be logged in to access the admin panel.</p>
              <button 
                onClick={() => router.push('/login')}
                className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                Go to Login
              </button>
            </div>
          </div>
        )
      }
    </section>




     



    </>
  )
}

export default page
