import { redirect } from "next/navigation"
import { createClient } from "./supabase"


export async function getProfile() {
  'use server'
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (error) {
    console.error('Error fetching profile:', error)
    return null
  }

  return profile
}

export async function getAdminGroups() {
  const supabase = await createClient()

  const { data: groups, error } = await supabase
    .from('groups')
    .select('*')
    .neq('name', 'admin')

  if (error) {
    console.error('Error fetching groups:', error)
    return []
  }

  return groups
}

export async function editGroupName(groupId: string, newName: string) {
  'use server'

  const supabase = await createClient()

  const { data, error } = await supabase
    .from('groups')
    .update({ name: newName })
    .eq('id', groupId)

  if (error) {
    console.error('Error updating group name:', error)
    return null
  }

  return data
}

export async function getProjectsByGroupId(groupId: number) {
  const supabase = await createClient()

  const { data: projects, error } = await supabase
    .from('projects')
    .select('*')
    .eq('group_id', groupId)

  if (error) {
    console.error('Error fetching projects:', error)
    return []
  }

  return projects
}

export async function getProjectById(projectId: number) {
  const supabase = await createClient()

  const { data: project, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .single()

  if (error) {
    console.error('Error fetching project:', error)
    return null
  }

  return project
}

export async function getSubProjectsByProjectId(projectId: number) {
  const supabase = await createClient()
  const { data: subProjects, error } = await supabase
    .from('subprojects')
    .select('*')
    .eq('project_id', projectId)

  if (error) {
    console.error('Error fetching sub-projects:', error)
    return []
  }

  return subProjects
}

export async function addNewProject(groupId: number, projectName: string) {
  'use server'
  const supabase = await createClient()

  // Generar un ID entero dentro del rango válido para PostgreSQL integer (1 a 2,147,483,647)
  const randomId = Math.floor(Math.random() * 2000000000) + 1

  // console.log('Generated random ID:', randomId)

  const { data, error } = await supabase
    .from('projects')
    .insert([{
      id: randomId,
      name: projectName,
      group_id: groupId
    }])

  if (error) {
    console.error('Error adding new project:', error)
    return null
  }

  // Redirigir de vuelta a la página del grupo después de crear el proyecto
  redirect(`/home/admin/group/${groupId}`)
}

export async function addNewSubProject(projectId: number, subProjectName: string, idGroup: number) {
  'use server'
  const supabase = await createClient()

  const randomId = Math.floor(Math.random() * 2000000000) + 1

  const { data, error } = await supabase
    .from('subprojects')
    .insert([{
      id: randomId,
      name: subProjectName,
      project_id: projectId
    }])

  if (error) {
    console.error('Error adding new sub-project:', error)
    return null
  }

  // Redirigir de vuelta a la página del proyecto después de crear el subproyecto
  redirect(`/home/admin/group/${idGroup}`)
}

export async function editProjectName(projectId: number, newName: string, idGroup: number) {
  'use server'
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .update({ name: newName })
    .eq('id', projectId)
  if (error) {
    console.error('Error updating project name:', error)
    return null
  }

  redirect(`/home/admin/group/${idGroup}`)
}

export async function deleteProject(projectId: number, idGroup: number) {
  'use server'
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .delete()
    .eq('id', projectId)
  if (error) {
    console.error('Error deleting project:', error)
    return null
  }
  // Redirigir de vuelta a la página del grupo después de eliminar el proyecto
  redirect(`/home/admin/group/${idGroup}`)
}

export async function editSubProject(subProjectId: number, newName: string, idGroup: number) {
  'use server'
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('subprojects')
    .update({ name: newName })
    .eq('id', subProjectId)
  if (error) {
    console.error('Error updating sub-project name:', error)
    return null
  }
  // Redirigir de vuelta a la página del grupo después de editar el subproyecto
  redirect(`/home/admin/group/${idGroup}`)
}

export async function deleteSubProject(subProjectId: number, idGroup: number) {
  'use server'
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('subprojects')
    .delete()
    .eq('id', subProjectId)
  if (error) {
    console.error('Error deleting sub-project:', error)
    return null
  }
  // Redirigir de vuelta a la página del grupo después de eliminar el subproyecto
  redirect(`/home/admin/group/${idGroup}`)
}

export async function getTask(subProjectID: number) {
  const supabase = await createClient()

  const { data: tasks, error } = await supabase
    .from('tasks')
    .select(`
      *,
      task_assignments (
        user_id,
        profiles (
          id,
          first_name,
          last_name,
          email
        )
      )
    `)
    .eq('subproject_id', subProjectID)

  if (error) {
    console.error('Error fetching tasks:', error)
    return []
  }

  // Transformar los datos para incluir la información del usuario asignado
  const tasksWithAssignedUser = tasks?.map(task => ({
    ...task,
    assignedUser: task.task_assignments?.[0]?.profiles || null
  })) || []

  return tasksWithAssignedUser
}


// export async function updateTask(taskId: number, updatedData: {
//   name?: string;
//   priority?: string;
//   deadline?: string;
//   points?: number;
//   status?: string;
//   description?: string;
// }) {
//   const supabase = await createClient()

//   const { data, error } = await supabase
//     .from('tasks')
//     .update(updatedData)
//     .eq('id', taskId)
//     .select()

//   if (error) {
//     console.error('Error updating task:', error)
//     return { success: false, error }
//   }

//   return { success: true, data }
// }

// export async function test(formData: FormData) {
//   'use server'
//   const grupo_id = formData.get('group') as string
//   const group_id = Number(grupo_id)
//   console.log('data de entrada:', formData)
//   console.log('group_id:', grupo_id)
//   console.log('integer group_id:', group_id)
// }