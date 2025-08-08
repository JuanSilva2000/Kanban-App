'use client'
import React from 'react'
import CreateNewFolderIcon from '@mui/icons-material/CreateNewFolder';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Input } from '@mui/material';


interface Props {
  id_group: number;
  addFunction: any;
}

export const BAddProject = ({ id_group, addFunction } : Props) => {
  const [open, setOpen] = React.useState(false);
  const [projectName, setProjectName] = React.useState('');

  const handleClickOpen = () => {
    setOpen(true);
    setProjectName('');
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    handleClose();
    e.preventDefault(); 
    await addFunction(id_group, projectName);
    handleClose();
  };
  return (
    <>
      <button onClick={handleClickOpen} className="flex items-center justify-center gap-2 p-4 bg-[#2E107D] rounded-lg shadow-lg mb-4 text-white font-bold hover:bg-[#260F5C] transition-colors duration-300 cursor-pointer w-auto self-end">
          <CreateNewFolderIcon /> 
          Añadir Proyecto
      </button>
       <Dialog open={open} onClose={handleClose}>
        <DialogTitle sx={{fontWeight: 'bold'}}>AÑADIR NUEVO PROYECTO</DialogTitle>
        <DialogContent sx={{ paddingBottom: 0 }}>
          <DialogContentText>
            Para añadir un nuevo proyecto, por favor ingresa el nombre del proyecto.
          </DialogContentText>
          <form onSubmit={handleSubmit}>
            <Input
              autoFocus
              required
              margin="dense"
              id="name"
              name="name"
              type="text"
              fullWidth
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
            <DialogActions>
              <Button onClick={handleClose}>Cancelar</Button>
              <Button type="submit">Añadir</Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
