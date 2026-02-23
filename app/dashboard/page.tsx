"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: {
    name: string;
  };
};

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
          setUsers(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching users:", err);
          setLoading(false);
        });
    }
  }, [status]);

  if (status === "loading" || (status === "authenticated" && loading)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="retro-box px-8 py-4 font-black text-xl bg-yellow-300 transform rotate-2 animate-pulse">
          FETCHING DATA...
        </div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen pb-12">

      <nav className="retro-box m-4 bg-[#76c4ff] sm:m-8 p-4 rotate-1">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center w-full sm:w-auto overflow-hidden">
            <h1 className="text-3xl font-black uppercase tracking-widest whitespace-nowrap overflow-hidden text-ellipsis w-full text-center sm:text-left">
              &gt; User_Database
            </h1>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3 retro-box px-3 py-1 bg-white">
              {session?.user?.image && (
                <div className="border border-black my-1">
                  <Image
                    src={session.user.image}
                    alt="Profile"
                    width={28}
                    height={28}
                  />
                </div>
              )}
              <span className="text-sm font-bold uppercase hidden sm:block">
                ADMIN: {session?.user?.name?.split(' ')[0]}
              </span>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="retro-button px-4 py-2 font-black uppercase bg-[#ff6b6b]"
            >
              Logout ⏏
            </button>
          </div>
        </div>
      </nav>

     
      <main className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="retro-box mb-8 p-4 bg-white -rotate-1 border-l-8 border-l-black">
          <h2 className="text-xl font-bold uppercase">Directory Contents</h2>
          <p className="mt-1 text-sm font-bold opacity-80 uppercase tracking-widest">
            {users.length} Records Found
          </p>
        </div>

        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {users.map((user, i) => (
            <div
              key={user.id}
              className={`retro-box bg-white flex flex-col hover:bg-yellow-100 transition-colors ${
                i % 2 === 0 ? "rotate-1" : "-rotate-1"
              }`}
            >
              <div className="p-4 border-b-4 border-black bg-[#d0ff71] flex justify-between items-center">
                <span className="font-black text-xl">#{user.id}</span>
                <div className="h-8 w-8 retro-box bg-white !border-2 flex items-center justify-center font-bold">
                  {user.name.charAt(0)}
                </div>
              </div>
              <div className="p-5 flex-grow">
                <h3 className="text-lg font-black uppercase mb-1 leading-tight">
                  {user.name}
                </h3>
                <p className="border-2 border-black px-2 py-1 bg-[#ffb4e6] text-sm font-bold mt-2 mb-4 inline-block">
                  @{user.company.name.substring(0, 10)}
                </p>
                
                <div className="space-y-2 mt-auto text-sm font-bold">
                  <div className="flex items-center overflow-hidden">
                    <span className="px-2 py-1 bg-black text-white mr-2">E:</span>
                    <span className="truncate">{user.email.toLowerCase()}</span>
                  </div>
                  <div className="flex items-center overflow-hidden">
                    <span className="px-2 py-1 bg-black text-white mr-2">T:</span>
                    <span className="truncate">{user.phone.split(' ')[0]}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
