import Input from '@mui/material/Input';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import Link from 'next/link';
import Select from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import {signup} from '@/app/utils/auth'

const page = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-8 w-full">
            <h1 className="text-3xl font-bold text-black">REGISTRO</h1>
            <form className='flex flex-col items-center gap-4 md:w-1/5 w-9/10' action={signup}>
                <Input
                    placeholder="Nombres"
                    className='mb-4 w-full'
                    autoFocus={true}
                    type='text'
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
                    name='first_name'
                />

                <Input
                    placeholder="Apellidos"
                    className='mb-4 w-full'
                    autoFocus={false}
                    type='text'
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
                    name='last_name'
                />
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
                    className='mb-2 w-full'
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
                <Select
                    placeholder="Selecciona tu grupo"
                    name="group"
                    required
                    sx={{ width: '100%' }}
                >
                    <Option value="1">Desarrollo web</Option>
                    <Option value="3">Inteligencia Artificial</Option>
                    <Option value="2">Seguridad Informática</Option>
                </Select>
                <button type='submit' className='bg-[#596AFD] px-4 py-2 rounded-lg text-center cursor-pointer w-full mt-2 text-white font-semibold'>Registrar</button>
            </form>
            <Link
                className='
                flex flex-row 
                items-center justify-end 
                gap-2 
                md:w-1/5 w-9/10
                '
                href="/auth/login"
            >
                <p className='font-semibold'>Iniciar Sesión</p>
                <ExitToAppIcon className='text-black' style={{ fontSize: 20 }} />
            </Link>
        </div>
    )
}

export default page;