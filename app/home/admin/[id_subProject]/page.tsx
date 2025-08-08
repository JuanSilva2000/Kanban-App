import { Header } from '@/app/components/Header';
import TasksContainer from '@/app/components/TaskContainer';
import WrapperTask from '@/app/components/WrapperTask';
import { getProfile, getTask } from '@/app/utils/utils';
import React from 'react'

type Params = {
  params: Promise<{ id_subProject: number }>;
}

const page = async ({params}: Params) => {
  const { id_subProject } = await params;
  const profile = await getProfile();
  const tasks = await getTask(id_subProject);
  
  return (
    <div>
        <Header profile={profile} />
        <main className='pb-10 w-full'>
          <WrapperTask tasks={tasks} profile={profile} id_subProject={id_subProject} />
        </main>
    </div>
  )
}

export default page;