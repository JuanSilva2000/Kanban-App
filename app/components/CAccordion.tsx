'use client'
import { Accordion, AccordionDetails, AccordionSummary, Avatar, Typography } from '@mui/material'
import Brightness1RoundedIcon from '@mui/icons-material/Brightness1Rounded';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import React from 'react'
import MEditTask from './MEditTask';
import { MAddTask } from './MAddTask';

type CAccordionProps = {
    status: string;
    color: string;
    tasks?: any[];
    id_subProject: number;
}

function stringToColor(string: string) {
    let hash = 0;
    let i;

    for (i = 0; i < string.length; i += 1) {
        hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }

    let color = '#';

    for (i = 0; i < 3; i += 1) {
        const value = (hash >> (i * 8)) & 0xff;
        color += `00${value.toString(16)}`.slice(-2);
    }

    return color;
}

function stringAvatar(name: string) {
    return {
        sx: {
            bgcolor: stringToColor(name),
        },
        children: `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`,
    };
}

export const CAccordion = ({ status, color, tasks, id_subProject }: CAccordionProps) => {
    const [openTask, setOpenTask] = React.useState<any>(null);
    const [openAddTask, setOpenAddTask] = React.useState<boolean>(false);

    // Handlers para modal de Edicion de tarea
    const handleClickOpen = (task: any) => {
        setOpenTask(task);
    };

    const handleClose = () => {
        setOpenTask(null);
    };

    // Handlers para modal de agregar tarea
    const handleClickOpenAdd = () => {
        setOpenAddTask(true);
    };

    const handleCloseAdd = () => {
        setOpenAddTask(false);
    };

    return (
        <>
            <Accordion className='w-full shadow-lg rounded-lg mb-4' defaultExpanded>
                <div className='flex items-center'>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1-content" id="panel1-header" className=" py-1 ">
                        <div className='flex items-center justify-between rounded-lg w-full'>
                            <h1 
                                className="text-white w-fit px-3 py-2 rounded-lg font-semibold text-sm sm:text-base"
                                style={{ backgroundColor: color }}
                            >
                                {status}
                            </h1>
                            <Typography className='text-xs sm:text-xs font-light ml-4 text-gray-400'>
                                {tasks ? tasks.length : 0} Tareas
                            </Typography>
                        </div>
                    </AccordionSummary>
                    <AddCircleOutlineOutlinedIcon
                        sx={{ color: 'gray', cursor: 'pointer', marginRight: '1rem', '&:hover': { color: 'black' } }}
                        onClick={handleClickOpenAdd}
                    />
                </div>
                <AccordionDetails className="px-4 py-2">
                    {tasks && tasks.length > 0 ? (
                        <div className="space-y-2">
                            {tasks.map((task, index) => (
                                <React.Fragment key={task.id || index}>
                                    <div className="p-2 rounded-lg shadow-md bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => handleClickOpen(task)}>
                                        {/* Layout para móvil */}
                                        <div className="block sm:hidden space-y-2">
                                            <div className="flex justify-between items-start">
                                                <p className='font-semibold text-sm flex-1'>{task.code}-{task.name}</p>
                                                {task.assignedUser && (
                                                    <Avatar
                                                        {...stringAvatar(task.assignedUser.first_name + ' ' + task.assignedUser.last_name)}
                                                        sx={{ width: 32, height: 32, fontSize: '0.8rem' }}
                                                    />
                                                )}
                                            </div>

                                            <div className="flex justify-between items-center text-xs text-gray-600">
                                                <span>{task.deadline}</span>

                                                <p className='font-medium'>
                                                    <Brightness1RoundedIcon sx={{
                                                        fontSize: 'small',
                                                        fontWeight: 'bolder',
                                                        color: task.priority === 'Urgente' ? '#C62A2F' : task.priority === 'Alta' ? '#FFA500' : task.priority === 'Baja' ? 'gray' : '#299764',
                                                        marginRight: '0.2rem'
                                                    }} />
                                                    {task.priority}
                                                </p>

                                                <span>{task.points} pts.</span>
                                            </div>

                                            <div className="flex justify-end">
                                                <span 
                                                    className="text-white px-2 py-1 rounded text-xs font-medium"
                                                    style={{ backgroundColor: color }}
                                                >
                                                    {task.status}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Layout para tablet y desktop */}
                                        <div className="hidden sm:flex items-center justify-between gap-4">
                                            <p className='font-semibold text-sm lg:text-base flex-1 min-w-0'>{task.code}-{task.name}</p>

                                            {task.assignedUser ? (
                                                <Avatar
                                                    {...stringAvatar(task.assignedUser.first_name + ' ' + task.assignedUser.last_name)}
                                                    sx={{ width: 25, height: 25, fontSize: '0.8rem' }}
                                                />
                                            ) : (
                                                <div className="w-5 h-5"></div>
                                            )}

                                            <p className='text-xs lg:text-sm min-w-fit font-medium'>{task.deadline}</p>
                                            <p className='text-xs lg:text-sm font-medium min-w-fit hidden md:block w-1/12 text-start'>
                                                <Brightness1RoundedIcon sx={{
                                                    fontSize: 'small',
                                                    fontWeight: 'bolder',
                                                    color: task.priority === 'Urgente' ? '#C62A2F' : task.priority === 'Alta' ? '#FFA500' : task.priority === 'Baja' ? 'gray' : '#299764',
                                                    marginRight: '0.2rem'
                                                }} />
                                                {task.priority}
                                            </p>
                                            <p className='text-xs lg:text-sm min-w-fit font-medium'>{task.points} pts.</p>
                                            <span 
                                                className="text-white px-3 py-1 rounded-lg text-xs lg:text-sm font-medium min-w-fit"
                                                style={{ backgroundColor: color }}
                                            >
                                                {task.status}
                                            </span>
                                        </div>
                                    </div>
                                </React.Fragment>
                            ))}

                        </div>
                    ) : (
                        <p className="text-gray-500 text-center py-8 text-sm">No hay tareas aquí</p>
                    )}


                </AccordionDetails>
            </Accordion>

            {/* Modal fuera del map para evitar múltiples renderizados */}
            {openTask && (
                <MEditTask task={openTask} closeFunc={handleClose} openState={!!openTask} />
            )}

            {openAddTask && (
                <MAddTask closeFunc={handleCloseAdd} openState={openAddTask} id_subProject={id_subProject} />
            )}
        </>
    )
}
