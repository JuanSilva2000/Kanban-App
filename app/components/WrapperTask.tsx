'use client'
import { Accordion, AccordionActions, AccordionDetails, AccordionSummary, Button } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Typography from '@mui/material/Typography';
import React, { useState } from 'react'
import { CAccordion } from './CAccordion';

type WrapperProps = {
  tasks: any[];
  profile: any;
  id_subProject: number;
}

const WrapperTask = ({ tasks, profile, id_subProject }: WrapperProps) => {
  const [taskList, setTaskList] = useState(tasks);

  const statusColors = {
    'Completado': '#299764',
    'En QA': '#95650bff',
    'En curso': '#2196F3',
    'Pendiente': '#FF5722',
    'Backlog': '#9E9E9E'
  };

  const allTasks = {
    'Completado': taskList.filter(task => task.status === 'Completado'),
    'En QA': taskList.filter(task => task.status === 'En QA'),
    'En curso': taskList.filter(task => task.status === 'En curso'),
    'Pendiente': taskList.filter(task => task.status === 'Pendiente'),
    'Backlog': taskList.filter(task => task.status === 'Backlog')
  }

  // console.log('All Tasks:', allTasks);

  return (
    <div className='flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 gap-2 w-full max-w-7xl mx-auto'>
      <CAccordion status='Completado' color={statusColors['Completado']} tasks={allTasks['Completado']} id_subProject={id_subProject} />

      <CAccordion status='En QA' color={statusColors['En QA']} tasks={allTasks['En QA']} id_subProject={id_subProject} />
      <CAccordion status='En curso' color={statusColors['En curso']} tasks={allTasks['En curso']} id_subProject={id_subProject} />
      <CAccordion status='Pendiente' color={statusColors['Pendiente']} tasks={allTasks['Pendiente']} id_subProject={id_subProject} />
      <CAccordion status='Backlog' color={statusColors['Backlog']} tasks={allTasks['Backlog']} id_subProject={id_subProject} />
    </div>
  )

}

export default WrapperTask;
