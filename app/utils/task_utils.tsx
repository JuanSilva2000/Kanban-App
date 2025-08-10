import { createSupabaseClient } from './supabaseClient'
import { getProfile } from './utils';

export async function updateTask(taskId: number, updatedData: {
  name?: string;
  description?: string;
  status?: string;
  deadline?: string;
  priority?: string;
  points?: number;
  user_assigned?: string;
}) {
  const supabase = createSupabaseClient()

  const formData = {
    name: updatedData.name,
    description: updatedData.description,
    status: updatedData.status,
    deadline: updatedData.deadline,
    priority: updatedData.priority,
    points: updatedData.points
  }

  // 1. Actualizar la tarea
  const { data, error } = await supabase
    .from('tasks')
    .update(formData)
    .eq('id', taskId)
    .select()

  if (error) {
    console.error('Error updating task:', error)
    return { success: false, error }
  }

  // 2. Manejar la asignación de usuario si se proporciona
  if (updatedData.user_assigned) {
    // Verificar si ya existe una asignación para esta tarea
    const { data: existingAssignment, error: checkError } = await supabase
      .from('task_assignments')
      .select('*')
      .eq('task_id', taskId)
      .single()

    if (checkError && checkError.code !== 'PGRST116') { // PGRST116 = no rows found
      console.error('Error checking existing assignment:', checkError)
      return { success: false, error: checkError }
    }

    if (existingAssignment) {
      // Actualizar asignación existente
      const { error: updateError } = await supabase
        .from('task_assignments')
        .update({ user_id: updatedData.user_assigned })
        .eq('task_id', taskId)

      if (updateError) {
        console.error('Error updating task assignment:', updateError)
        return { success: false, error: updateError }
      }
    } else {
      // Crear nueva asignación
      const { error: insertError } = await supabase
        .from('task_assignments')
        .insert({
          task_id: taskId,
          user_id: updatedData.user_assigned
        })

      if (insertError) {
        console.error('Error creating task assignment:', insertError)
        return { success: false, error: insertError }
      }
    }
  } else {
    // Si user_assigned está vacío, eliminar la asignación existente
    const { error: deleteError } = await supabase
      .from('task_assignments')
      .delete()
      .eq('task_id', taskId)

    if (deleteError) {
      console.error('Error removing task assignment:', deleteError)
      return { success: false, error: deleteError }
    }
  }

  return { success: true, data }
}

export async function addTask(newTask: {
  code: string;
  name: string;
  description?: string;
  status: string;
  priority: string;
  deadline: string;
  points: number;
  subproject_id: number;
  user_assigned?: string;
}) {
  const supabase = createSupabaseClient()
  const randomId = Math.floor(Math.random() * 2000000000) + 1

  const task_new = {
    id: randomId,
    code: newTask.code,
    name: newTask.name,
    description: newTask.description,
    status: newTask.status,
    deadline: newTask.deadline,
    priority: newTask.priority,
    points: newTask.points,
    subproject_id: newTask.subproject_id,
  }

  const { data, error } = await supabase
    .from('tasks')
    .insert(task_new)
    .select()

  if (error) {
    console.error('Error adding task:', error)
    return { success: false, error }
  }

  if (newTask.user_assigned) {
    const { error: assignError } = await supabase
      .from('task_assignments')
      .insert({
        task_id: randomId,
        user_id: newTask.user_assigned
      })

    if (assignError) {
      console.error('Error assigning user to task:', assignError)
      return { success: false, error: assignError }
    }
  }

  return { success: true, data }
}

export async function deleteTask(taskId: number) {
  const supabase = createSupabaseClient()

  const { data, error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', taskId)
    .select()

  if (error) {
    console.error('Error deleting task:', error)
    return { success: false, error }
  }

  return { success: true, data }
}

export async function getUserAssignedTask(taskID: number) {
  const supabase = createSupabaseClient()

  const { data: userTask, error } = await supabase
    .from('task_assignments')
    .select('user_id')
    .eq('task_id', taskID)

  if (error) {
    console.error('Error fetching user assigned tasks:', error)
    return []
  }

  return userTask

}

export async function getAllProfiles() {
  const supabase = createSupabaseClient()

  const { data: profiles, error } = await supabase
    .from('profiles')
    .select('*')
    .order('first_name')

  if (error) {
    console.error('Error fetching profiles:', error)
    return []
  }

  return profiles
}

export async function updateProfile(formData: {
  email: string,
  first_name: string,
  last_name: string,
  username: string,
  confirmPassword?: string,
  currentPassword?: string,
  newPassword?: string
}, email: string, userId: string, shouldChangePassword: boolean = false) {

  console.log('Updating profile with data:', formData);
  console.log('User email:', email);
  console.log('Should change password:', shouldChangePassword);
  
  const supabase = createSupabaseClient()

  // Solo procesar cambio de contraseña si shouldChangePassword es true
  if (shouldChangePassword) {
    // Verificar que todos los campos de contraseña estén presentes
    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      return { success: false, message: 'Todos los campos de contraseña son requeridos para cambiar la contraseña' }
    }

    // Verificar que las nuevas contraseñas coincidan
    if (formData.newPassword !== formData.confirmPassword) {
      return { success: false, message: 'Las nuevas contraseñas no coinciden' }
    }

    // Verificar la contraseña actual
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password: formData.currentPassword
    })

    if (signInError) {
      return { success: false, message: 'Contraseña actual incorrecta' }
    }

    // Actualizar la contraseña
    const { error: updateError } = await supabase.auth.updateUser({
      email: formData.email,
      password: formData.newPassword
    })

    if (updateError) {
      return { success: false, message: updateError.message }
    }
  }

  // Actualizar los datos del perfil (siempre se ejecuta)
  const { data: profileData, error: profileError } = await supabase
    .from('profiles')
    .update({
      email: formData.email,
      first_name: formData.first_name,
      last_name: formData.last_name,
      username: formData.username
    })
    .eq('id', userId)
    .select()

  if (profileError) {
    return { success: false, message: profileError.message }
  }

  const successMessage = shouldChangePassword 
    ? 'Perfil y contraseña actualizados correctamente'
    : 'Perfil actualizado correctamente';

  return { success: true, data: profileData, message: successMessage }
}