"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function PesertaPage() {
  const router = useRouter();

  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login");
        return;
      }

      const userDoc = await getDoc(doc(db, "users", user.uid));

      if (userDoc.exists()) {
        setUserData(userDoc.data());
      }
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
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow p-6">
          <h1 className="text-2xl font-bold">Dashboard Peserta</h1>

          <div className="mt-5 space-y-2">
            <p>
              <strong>Nama:</strong> {userData.name}
            </p>

            <p>
              <strong>NIS:</strong> {userData.nis}
            </p>

            <p>
              <strong>Kelas:</strong> {userData.className}
            </p>

            <p>
              <strong>Role:</strong> {userData.role}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="mt-6 bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>
    </main>
  );
}
