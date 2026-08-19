"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login");
        return;
      }

      const userDoc = await getDoc(doc(db, "users", user.uid));

      if (!userDoc.exists()) {
        router.push("/login");
        return;
      }

      const data = userDoc.data();

      if (data.role !== "admin") {
        router.push("/peserta");
        return;
      }

      setUserData(data);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-5">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-xl shadow p-6">
          <h1 className="text-3xl font-bold">Dashboard Admin</h1>

          <p className="mt-2 text-gray-600">Selamat datang, {userData.name}</p>

          <div className="grid md:grid-cols-3 gap-5 mt-8">
            <div className="bg-blue-50 p-5 rounded-xl">
              <h2 className="font-bold">Bank Soal</h2>

              <p className="text-gray-500">Kelola soal ujian</p>
            </div>

            <div className="bg-green-50 p-5 rounded-xl">
              <h2 className="font-bold">Ujian</h2>

              <p className="text-gray-500">Kelola ujian</p>
            </div>

            <div className="bg-yellow-50 p-5 rounded-xl">
              <h2 className="font-bold">Hasil</h2>

              <p className="text-gray-500">Lihat nilai peserta</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-8 bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>
    </main>
  );
}
