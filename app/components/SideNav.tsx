'use client'
import Link from 'next/link'
import React from 'react'


interface SideNavProps {
    projects: {
        id: number;
        name: string;
        group_id: number;
    }[];
}

export const SideNav = ({ projects }: SideNavProps) => {
  return (
    <nav className="flex flex-col items-center justify-start px-8 bg-[#596AFD] h-9/12 w-60 rounded-lg shadow-lg ml-5 ">
        <div className="mt-4 flex flex-col items-center justify-center w-full text-white text-lg font-bold pt-5">
          {projects.map((project) => (
            <Link key={project.id} href={`/home/admin/group/dashboard/${project.id}`} className="py-2 cursor-pointer hover:bg-gray-200 hover:text-black w-full text-center">
              {project.name}
            </Link>
          ))}
        </div>
    </nav>
  )
}
