import Input from '@mui/material/Input';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import Link from "next/link";
import {login} from "@/app/utils/auth";

const page = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-8 w-full rounded-lg shadow-lg ">      
      <h1 className="text-3xl font-bold text-black">INICIAR SESIÓN</h1>
        <form className='flex flex-col items-center gap-4 md:w-1/5 w-9/10' action={login}>
            <Input
                placeholder="Correo electrónico"
                className='mb-4 w-full'
                autoFocus={true}
                type='email'
                sx={{
                  color: '#596AFD',
                  '& input': {
                    color: '#596AFD',
                  },
                  '& input::placeholder': {
                    color: 'gray',
                    opacity: 1,
                  },
                }}
                name='email'
            />

            <Input
                placeholder="Contraseña"
                className='mb-4 w-full'
                autoFocus={false}
                type='password'
                sx={{
                  color: '#596AFD',
                  '& input': {
                    color: '#596AFD',
                  },
                  '& input::placeholder': {
                    color: 'gray',
                    opacity: 1,
                  },
                }}
                name='password'
            />


            <button type='submit' className='bg-[#596AFD] px-4 py-2 rounded-lg text-center cursor-pointer w-full mt-1 text-white font-semibold'>Iniciar Sesión</button>
        </form>
         <Link 
          className='
            flex flex-row 
            items-center justify-end 
            gap-2 
            md:w-1/5 w-9/10
            ' 
            href="/auth/register"
        >
          <p className='font-semibold'>Registrarse</p>
          <ExitToAppIcon className='text-black' style={{ fontSize: 20 }} />
        </Link>

    </div>
  )
}

export default page
