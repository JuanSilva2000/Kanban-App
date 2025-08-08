'use client'
import React, { useState } from 'react'
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import AddBoxIcon from '@mui/icons-material/AddBox';
import DeleteIcon from '@mui/icons-material/Delete';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Input } from '@mui/material';

interface PropsEditionGroup {
    previousData: string;
    idProject: number;
    addFunction: any;
    editFunction: any;
    deleteFunction: any;
    idGroup: number;
    showAdd: boolean;
}

export const EditionGroup = ({
    previousData,
    idProject,
    addFunction,
    editFunction,
    deleteFunction,
    idGroup,
    showAdd,
}: PropsEditionGroup) => {
    const [openAdd, setOpenAdd] = useState(false)
    const [openEdit, setOpenEdit] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [subProjectName, setSubProjectName] = useState('');
    const [editName, setEditName] = useState(previousData);

    const handleAddOpen = () => {
        setOpenAdd(true);
    };

    const handleEditOpen = () => {
        setOpenEdit(true);
    };

    const handleDeleteOpen = () => {
        setOpenDelete(true);
    };

    const handleAddClose = () => {
        setOpenAdd(false);
    };

    const handleEditClose = () => {
        setOpenEdit(false);
    };

    const handleDeleteClose = () => {
        setOpenDelete(false);
    };

    const handleAddNewSubProject = async (e: React.FormEvent) => {
        handleAddClose();
        e.preventDefault();
        await addFunction(idProject, subProjectName, idGroup);
        handleAddClose();
    };

    const handleEditProjectName = async (e: React.FormEvent) => {
        handleEditClose();
        e.preventDefault();
        await editFunction(idProject, editName, idGroup);
        handleEditClose();
    };

    const handleDeleteProject = async (e: React.FormEvent) => {
        handleDeleteClose();
        e.preventDefault();
        await deleteFunction(idProject, idGroup);
        handleDeleteClose();
    };

    return (
        <>
            {showAdd && <AddBoxIcon className="text-[#596AFD] text-xl self-end hover:text-blue-200 cursor-pointer" onClick={handleAddOpen} />}
            <ModeEditOutlineIcon className="text-[#2E107D] text-xl self-end hover:text-blue-200 cursor-pointer" onClick={handleEditOpen} />
            <DeleteIcon className="text-red-700 text-xl self-end hover:text-red-700 cursor-pointer" onClick={handleDeleteOpen} />

            <Dialog open={openAdd} onClose={handleAddClose}>
                <DialogTitle sx={{ fontWeight: 'bold' }}>CREAR SUBPROYECTO</DialogTitle>
                <DialogContent sx={{ paddingBottom: 0 }}>
                    <DialogContentText>
                        Para añadir un nuevo subproyecto, por favor ingresa el nombre del subproyecto.
                    </DialogContentText>
                    <form onSubmit={handleAddNewSubProject}>
                        <Input
                            autoFocus
                            required
                            margin="dense"
                            id="name"
                            name="subProjectName"
                            type="text"
                            value={subProjectName}
                            onChange={(e) => setSubProjectName(e.target.value)}
                            fullWidth
                        />
                        <DialogActions>
                            <Button onClick={handleAddClose}>Cancel</Button>
                            <Button type="submit">Añadir</Button>
                        </DialogActions>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={openEdit} onClose={handleEditClose}>
                <DialogTitle sx={{ fontWeight: 'bold' }}>EDITAR PROYECTO</DialogTitle>
                <DialogContent sx={{ paddingBottom: 0 }}>
                    <DialogContentText>
                        Por favor ingresa el nuevo nombre.
                    </DialogContentText>
                    <form onSubmit={handleEditProjectName}>
                        <Input
                            autoFocus
                            required
                            margin="dense"
                            id="name"
                            name="projectName"
                            type="text"
                            placeholder={previousData}
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            fullWidth
                        />
                        <DialogActions>
                            <Button onClick={handleAddClose}>Cancel</Button>
                            <Button type="submit">Guardar</Button>
                        </DialogActions>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={openDelete} onClose={handleDeleteClose}>
                <DialogTitle sx={{ fontWeight: 'bold' }}>ELIMINAR</DialogTitle>
                <DialogContent sx={{ paddingBottom: 0 }}>
                    <DialogContentText>
                        ¿Estás seguro de que deseas eliminar {previousData}?
                    </DialogContentText>
            
                    <DialogActions>
                        <Button onClick={handleDeleteClose}>Cancelar</Button>
                        <Button onClick={handleDeleteProject}>Acceptar</Button>
                    </DialogActions>
                </DialogContent>
            </Dialog>
        </>
    )
}
