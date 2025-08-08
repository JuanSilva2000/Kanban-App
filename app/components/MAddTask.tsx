import React from 'react'
import Dialog from '@mui/material/Dialog';
import { Avatar, Button, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import Brightness1RoundedIcon from '@mui/icons-material/Brightness1Rounded';
import CloseIcon from '@mui/icons-material/Close';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import AddTaskOutlinedIcon from '@mui/icons-material/AddTaskOutlined';
import { getAllProfiles, addTask } from '../utils/task_utils';

type MAddTaskProps = {
    closeFunc: () => void;
    openState: boolean;
    id_subProject: number;
}

export const MAddTask = ({ closeFunc, openState, id_subProject }: MAddTaskProps) => {
    const [formData, setFormData] = React.useState({
        code: '',
        name: '',
        description: '',
        status: '',
        deadline: '',
        priority: '',
        points: 0,
        subproject_id: id_subProject,
        user_assigned: '',
    });

    const [profiles, setProfiles] = React.useState<any[]>([]);

    const loadProfiles = async () => {
        try {
            const profilesData = await getAllProfiles();
            setProfiles(profilesData || []);
        } catch (error) {
            console.error('Error loading profiles:', error);
            setProfiles([]);
        }
    };

    React.useEffect(() => {
        loadProfiles();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // console.log('Form submitted:', formData);
        try {
            const response = await addTask(formData);
            if (response.success) {
                closeFunc();
                location.reload();
            }
        } catch (error) {
            console.error('Error adding task:', error);
        }
    };

    return (
        <React.Fragment>
            <Dialog open={openState} onClose={closeFunc}>
                <div className="flex items-center justify-start px-5 py-2 bg-[#596AFD] text-white">
                    <AssignmentOutlinedIcon />
                    <DialogTitle>AÑADIR TAREA</DialogTitle>
                </div>
                <DialogContent>
                    <form>
                        <TextField
                            autoFocus
                            margin="dense"
                            id="code"
                            label="Código de la tarea"
                            type="text"
                            fullWidth
                            variant="outlined"
                            value={formData.code}
                            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                        />

                        <TextField
                            autoFocus
                            margin="dense"
                            id="name"
                            name="name"
                            type="text"
                            fullWidth
                            label="Nombre de la tarea"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            multiline
                        />

                        <div className='flex gap-4 my-2'>
                            <FormControl fullWidth margin='dense'>
                                <InputLabel id="status-select-label">Estado</InputLabel>
                                <Select
                                    labelId="status-select-label"
                                    id="status-select"
                                    value={formData.status}
                                    label="Estado"
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                >
                                    <MenuItem value="Completado">
                                        <h1 className='bg-[#4CAF50] text-white w-fit px-2 rounded-lg font-semibold text-sm sm:text-base'>Completado</h1>
                                    </MenuItem>
                                    <MenuItem value="En QA">
                                        <h1 className='bg-[#95650bff] text-white w-fit px-2 rounded-lg font-semibold text-sm sm:text-base'>En QA</h1>
                                    </MenuItem>
                                    <MenuItem value="En curso">
                                        <h1 className='bg-[#2196F3] text-white w-fit px-2 rounded-lg font-semibold text-sm sm:text-base'>En curso</h1>
                                    </MenuItem>
                                    <MenuItem value="Pendiente">
                                        <h1 className='bg-[#FF5722] text-white w-fit px-2 rounded-lg font-semibold text-sm sm:text-base'>Pendiente</h1>
                                    </MenuItem>
                                    <MenuItem value="Backlog">
                                        <h1 className='bg-[#9E9E9E] text-white w-fit px-2 rounded-lg font-semibold text-sm sm:text-base'>Backlog</h1>
                                    </MenuItem>
                                </Select>
                            </FormControl>

                            <FormControl fullWidth margin='dense'>
                                <InputLabel id="priority-select-label">Prioridad</InputLabel>
                                <Select
                                    labelId="priority-select-label"
                                    id="priority-select"
                                    value={formData.priority}
                                    label="Prioridad"
                                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                >
                                    <MenuItem value="Urgente">
                                        <Brightness1RoundedIcon sx={{
                                            fontSize: 'small',
                                            fontWeight: 'bolder',
                                            color: '#C62A2F',
                                            marginRight: '0.2rem'
                                        }} />
                                        Urgente
                                    </MenuItem>
                                    <MenuItem value="Alta"> <Brightness1RoundedIcon sx={{
                                        fontSize: 'small',
                                        fontWeight: 'bolder',
                                        color: '#FFA500',
                                        marginRight: '0.2rem'
                                    }} />
                                        Alta
                                    </MenuItem>
                                    <MenuItem value="Normal"> <Brightness1RoundedIcon sx={{
                                        fontSize: 'small',
                                        fontWeight: 'bolder',
                                        color: '#299764',
                                        marginRight: '0.2rem'
                                    }} />
                                        Normal
                                    </MenuItem>
                                    <MenuItem value="Baja"> <Brightness1RoundedIcon sx={{
                                        fontSize: 'small',
                                        fontWeight: 'bolder',
                                        color: '#bababaff',
                                        marginRight: '0.2rem'
                                    }} />
                                        Baja
                                    </MenuItem>
                                </Select>
                            </FormControl>
                        </div>

                        <FormControl fullWidth margin="dense">
                            <InputLabel id="assigned-user-select-label">Usuario asignado</InputLabel>
                            <Select
                                labelId="assigned-user-select-label"
                                id="assigned-user-select"
                                value={formData.user_assigned}
                                label="Usuario asignado"
                                onChange={(e) => setFormData({ ...formData, user_assigned: e.target.value })}
                            >
                                <MenuItem value="">
                                    <em>Sin asignar</em>
                                </MenuItem>
                                {profiles.map((profile) => (
                                    <MenuItem key={profile.id} value={profile.id} sx={{ display: 'flex', gap: '0.5rem' }}>
                                        <div className='flex items-center gap-2'>
                                            <Avatar>{profile.first_name.charAt(0)}{profile.last_name.charAt(0)}</Avatar>
                                            {profile.first_name} {profile.last_name}
                                        </div>
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <div className='flex gap-4 my-2'>
                            <TextField
                                margin="dense"
                                id="points"
                                name="points"
                                type="number"
                                fullWidth
                                label="Puntos"
                                value={formData.points}
                                onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) || 0 })}
                            />

                            <TextField
                                margin="dense"
                                id="deadline"
                                name="deadline"
                                type="date"
                                fullWidth
                                label="Fecha de entrega"
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                value={formData.deadline}
                                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                            />
                        </div>

                        <TextField
                            margin="dense"
                            id="description"
                            name="description"
                            type="text"
                            fullWidth
                            label="Descripción"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={4}
                            multiline
                        />

                    </form>
                </DialogContent>
                <DialogActions>
                    <Button onClick={closeFunc} startIcon={<CloseIcon />}
                        sx={{
                            backgroundColor: '#141414ff',
                            color: 'white',
                            px: 3,
                            py: 1,
                            borderRadius: '8px',
                            '&:hover': { backgroundColor: '#373737ff' }
                        }}>
                        Cancel
                    </Button>

                    <Button type="submit" startIcon={<AddTaskOutlinedIcon />}
                        onClick={handleSubmit}
                        sx={{
                            backgroundColor: '#596AFD',
                            color: 'white',
                            px: 3,
                            py: 1,
                            borderRadius: '8px',
                            '&:hover': { backgroundColor: '#5E548E' },
                            '&:disabled': { backgroundColor: '#555', color: '#888' }
                        }}
                    >
                        Añadir
                    </Button>
                </DialogActions>

            </Dialog>
        </React.Fragment>
    )
}
