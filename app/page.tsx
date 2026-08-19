"use client";

import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function Home() {
  const [status, setStatus] = useState("");

  const testFirebase = async () => {
    try {
      setStatus("Menghubungkan ke Firebase...");

      await addDoc(collection(db, "test"), {
        message: "Firebase berhasil terhubung",
        createdAt: new Date(),
      });

      setStatus("✅ Firebase berhasil terhubung!");
    } catch (error) {
      console.error(error);
      setStatus("❌ Firebase gagal terhubung");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-6">CBT Sekolah</h1>

        <button
          onClick={testFirebase}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Test Firebase
        </button>

        <p className="mt-5">{status}</p>
      </div>
    </main>
  );
}
