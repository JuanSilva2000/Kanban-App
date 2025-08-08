'use client'
import React from 'react'
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Input, TextField } from '@mui/material';

interface EditSeccionProps {
    editFunction: any;
    currentData: any;
}

export const EditSeccion = ({ editFunction, currentData }: EditSeccionProps) => {
    const [open, setOpen] = React.useState(false);
    const [newName, setNewName] = React.useState(currentData.name);

    const handleClickOpen = () => {
        setOpen(true);
        setNewName(currentData.name);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSubmit = async () => {
        await editFunction(currentData.id, newName);
        handleClose();
    };


    return (
        <>
            <div className="flex w-full justify-end px-5 mb-3" onClick={handleClickOpen}>
                <ModeEditOutlineIcon className="text-gray-300 text-xl self-end hover:text-gray-500 cursor-pointer" />
            </div>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle sx={{fontWeight: 'bolder'}}>EDITAR</DialogTitle>
                <DialogContent sx={{ paddingBottom: 0 }}>
                   <div className='w-100'></div> 
                    <form onSubmit={handleSubmit}>
                        <Input
                            autoFocus
                            required
                            margin="dense"
                            id="name"
                            name="name"
                            type="text"
                            fullWidth
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            placeholder={`${currentData.name}`}
                            // variant="standard"
                        />
                        <DialogActions>
                            <Button onClick={handleClose} sx={{ color: 'black', border: '3px solid #596AFD', marginBottom: 2 }}>Cancel</Button>
                            <Button type="submit" sx={{ color: 'white', border: '3px solid #596AFD', backgroundColor: '#596AFD', marginBottom: 2 }}>Editar</Button>
                        </DialogActions>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    )
}
