import { BAddProject } from '@/app/components/BAddProject';
import { Header } from '@/app/components/Header';
import {
  getProfile,
  getProjectsByGroupId,
  getSubProjectsByProjectId,
  deleteProject,
  editSubProject,
  deleteSubProject
} from '@/app/utils/utils';
import React from 'react'
import { addNewProject, addNewSubProject, editProjectName } from '@/app/utils/utils';
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import DeleteIcon from '@mui/icons-material/Delete';
import { EditionGroup } from '@/app/components/EditionGroup';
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
                <span className="flex gap-2">
                  <EditionGroup
                    previousData={project.name}
                    idProject={project.id}
                    addFunction={addNewSubProject}
                    editFunction={editProjectName}
                    deleteFunction={deleteProject}
                    idGroup={id_group}
                    showAdd={true}
                  />
                </span>
              </div>

              <div className="mt-2 shadow-md bg-gray-100 rounded-lg border-3 border-black-100">
                {allSubProjects?.filter(sub => sub.project_id === project.id).length ? (
                  allSubProjects.filter(sub => sub.project_id === project.id).map(sub => (
                    <Link href={`/home/admin/${sub.id}`} key={sub.id} className="text-black ">
                      <div key={sub.id} className="flex justify-between ml-4 cursor-pointer p-1 rounded text-black hover:bg-[#596AFD] hover:text-white transition-colors px-3">
                        <p className='font-bold'>{sub.name}</p>
                        <span className="flex gap-2">
                          <EditionGroup
                            previousData={sub.name}
                            idProject={sub.id}
                            addFunction={addNewSubProject}
                            editFunction={editSubProject}
                            deleteFunction={deleteSubProject}
                            idGroup={id_group}
                            showAdd={false}
                          />
                        </span>
                      </div>
                    </Link>
                    
                  ))
                ) : (
                  <p className='ml-4 font-thin p-2 text-black'>Vacío</p>
                )}
              </div>
            </div>
          ))}

          <BAddProject id_group={id_group} addFunction={addNewProject} />
        </div>
      </div>
    </div>
  )
}

export default page;