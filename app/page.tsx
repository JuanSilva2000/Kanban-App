import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-8">
      <h1 className="text-6xl font-bold text-black">Bienvenido</h1>
      <main className="flex flex-row justify-center gap-4">
        <Link href="/auth/login">
          <p className="text-white hover:bg-[#4752c4]
              bg-[#596AFD] 
              p-3 rounded 
              font-semibold 
              w-35 
              text-center 
              ">Iniciar sesión</p>
        </Link>

        <Link href="/auth/register">
          <p className="text-black p-3 rounded font-semibold border-2 border-[#596AFD] w-35 text-center hover:border-[#4752c4] ">Registrarse</p>
        </Link>
      </main>
    </div>
  );
}
