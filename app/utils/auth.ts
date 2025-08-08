'use server'
import { createClient } from "@/app/utils/supabase";
import { group } from "console";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  // Autenticar al usuario
  const { error } = await supabase.auth.signInWithPassword(data)
  if (error) {
    console.error('Error signing in:', error)
    // redirect('/auth/login?error=Invalid credentials')
  }

  // Revalidar la caché después del login exitoso
  revalidatePath('/', 'layout')

  // Obtener el role_id del usuario autenticado
  const groupIDResponse = await supabase
    .from('profiles')
    .select('role_id')
    .eq('email', data.email)
    .single();

  if (groupIDResponse.error) {
    console.error('Error fetching role:', groupIDResponse.error)
    // redirect('/auth/login?error=Profile not found')
  }

  const roleID = groupIDResponse.data?.role_id;
  
  const groupRedirects: Record<number, string> = {
    1: '/home/admin',
    2: '/home/user',
    3: '/home/requester',
  };

  if (roleID && groupRedirects[roleID]) {
    redirect(groupRedirects[roleID]);
  } else {
    console.error('Role ID not found or invalid:', roleID);
    // redirect('/auth/login?error=Invalid role')
  }
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const first_name = formData.get('first_name') as string
  const last_name = formData.get('last_name') as string
  const grupo_id = formData.get('group') as string
  const group_id = Number(grupo_id)

  // 1. Crear usuario en auth.users
  const { data: authData, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
  })

  if (signUpError || !authData.user) {
    redirect('/error')  // manejar errores
  }

  // 2. Insertar en profiles (con el ID del usuario creado)
  const { error: profileError } = await supabase
    .from('profiles')
    .insert({
      id: authData.user.id,
      email,
      first_name,
      last_name,
      role_id: 3,
      group_id: group_id
    })

  if (profileError) {
    console.error('Error inserting profile:', profileError)
  }

  revalidatePath('/', 'layout')
  redirect('/auth/login')
}

export async function signOut() {
  const supabase = await createClient()

  const { error } = await supabase.auth.signOut()

  if (error) {
    console.error('Error signing out:', error)
  }

  redirect('/auth/login')
}

export async function test(formData: FormData){
  const grupo_id = formData.get('group') as string
  const group_id = Number(grupo_id)
  console.log('data de entrada:', formData)
  console.log('group_id:', grupo_id)
  console.log('integer group_id:', group_id)
}