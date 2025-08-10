import {createSupabaseClient} from '../supabaseClient'
import { createClient } from "../supabase"

export async function getGroups() {
    const supabase = await createClient();

    // 1. Obtener el usuario autenticado
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        console.error('Error fetching user data:', userError);
        return null;
    }

    // 2. Obtener el perfil del usuario con el grupo relacionado
    const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select(`
            *,
            groups (
                id,
                name
            )
        `)
        .eq('id', user.id)
        .single();

    if (profileError) {
        console.error('Error fetching profile with group:', profileError);
        return null;
    }

    // 3. Retornar el objeto completo del grupo o solo el nombre
    return {
        groupName: profileData?.groups?.name || null,
        groupId: profileData?.groups?.id || null
    };
}
