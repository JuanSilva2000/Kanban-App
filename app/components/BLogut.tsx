'use client'
import { signOut } from "@/app/utils/auth";

const BLogout = () => {

  return (
    <>
        <button onClick={async () => {
            await signOut()
        }}
        className="bg-[#596AFD] text-white px-4 py-2 rounded hover:bg-[#2f345eff] transition duration-200 cursor-pointer"
        >
            Cerrar Sesion
        </button>
    </>
  )
}

export default BLogout