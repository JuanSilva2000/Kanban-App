import { Header } from '@/app/components/Header';
import {
  getProfile,
  getProjectsByGroupId,
  getSubProjectsByProjectId,
} from '@/app/utils/utils';
import React from 'react'
import Link from 'next/link';

interface PageProps {
  params: Promise<{
    id_group: number;
  }>;
}

const page = async ({ params }: PageProps) => {
  const { id_group } = await params;

  const profile = await getProfile();
  const projects = await getProjectsByGroupId(id_group);
  

  const allSubProjects: any[] = [];
  for (const project of projects) {
    const subProjects = await getSubProjectsByProjectId(project.id);
    allSubProjects.push(...subProjects);
  }

  return (
    <div className="flex flex-col h-screen">
      <Header profile={profile} />
      <div className='flex flex-col items-center justify-center w-full'>
        <div className='flex flex-col w-9/10 rounded-lg'>
          {projects.map((project) => (
            <div key={project.id} className="p-4 bg-white rounded-lg shadow-lg mb-4">
              <div className="flex align-items-center justify-between text-lg font-bold text-[#596AFD] border-b-2 border-white pb-2">
                <h1 >{project.name}</h1>
              </div>

              <div className="mt-2 shadow-md bg-gray-100 rounded-lg border-3 border-black-100">
                {allSubProjects?.filter(sub => sub.project_id === project.id).length ? (
                  allSubProjects.filter(sub => sub.project_id === project.id).map(sub => (
                    <Link href={`/home/user/${sub.id}`} key={sub.id} className="text-black ">
                      <div key={sub.id} className="flex justify-between ml-4 cursor-pointer p-1 rounded text-black hover:bg-[#596AFD] hover:text-white transition-colors px-3">
                        <p className='font-bold'>{sub.name}</p>
                      </div>
                    </Link>
                    
                  ))
                ) : (
                  <p className='ml-4 font-thin p-2 text-black'>Vacío</p>
                )}
              </div>
            </div>
          ))}

          {/* <BAddProject id_group={id_group} addFunction={addNewProject} /> */}
        </div>
      </div>
    </div>
  )
}

export default page;