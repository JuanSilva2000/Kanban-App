'use client'
import { Avatar, Box, Divider, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import BrightnessLowRoundedIcon from '@mui/icons-material/BrightnessLowRounded';
import React, { Suspense } from 'react'
import BLogout from './BLogut';
import Link from 'next/link';

interface Profile {
    username?: string;
    email?: string;
    first_name?: string;
    last_name?: string;
    role_id?: number;
}

interface Header {
    profile?: Profile;
    showTitle?: boolean;
}

export const Header: React.FC<Header> = ({ profile, showTitle }) => {
    const [isDrawerOpen, setIsDrawerOpen] = React.useState(false)

    const toggleDrawer = (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
        if (
            event.type === 'keydown' &&
            ((event as React.KeyboardEvent).key === 'Tab' ||
                (event as React.KeyboardEvent).key === 'Shift')
        ) {
            return;
        }
        setIsDrawerOpen(open);
    }

    const drawerContent = (
        <Box
            sx={{
                width: 250,
                bgcolor: '#e9e9e9ff',
                height: '100vh',
                borderRadius: '10px',
                color: 'black'
            }}
            role="presentation"
            onClick={toggleDrawer(false)}
            onKeyDown={toggleDrawer(false)}
        >
            <List>
                {['Perfil', 'Configuración'].map((text, index) => (
                    <Link href={`/profile/${text}`} key={index}>
                        <ListItem key={text} disablePadding sx={{ color: 'black' }}>
                            <ListItemButton sx={{ '&:hover': { bgcolor: '#b5b5b5ff' } }}>
                                <ListItemIcon>
                                    {index % 2 === 0 ?
                                        <PersonRoundedIcon sx={{ color: '#2f345eff' }} /> :
                                        <BrightnessLowRoundedIcon sx={{ color: '#2f345eff' }} />
                                    }
                                </ListItemIcon>
                                <ListItemText
                                    primary={text}
                                    sx={{ color: '#2f345eff' }}
                                />
                            </ListItemButton>
                        </ListItem>
                    </Link>
                ))}
            </List>
            <Divider sx={{ bgcolor: '#2f345eff' }} />
            <div className="flex justify-center items-center p-4">
                <BLogout />
            </div>
        </Box>
    )

    return (
        <div className="flex items-center justify-between p-5 pr-10 pt-8  md:pr-15 gap-1">
            <div className='w-10px'></div>
            {showTitle ? (
                <>
                    <Suspense fallback={<div>Loading...</div>}>
                        <h1 className='text-2xl md:text-4xl font-bold text-black'>
                            Bienvenido <span className='text-[#596AFD]'>{profile?.first_name} {profile?.last_name} </span> !
                        </h1>
                    </Suspense>
                </>
            ) : null}

            <Avatar
                sx={{
                    bgcolor: '#596AFD',
                    cursor: 'pointer'
                }}
                onClick={toggleDrawer(true)}
            >
                {profile?.first_name?.charAt(0)}
                {profile?.last_name?.charAt(0)}
            </Avatar>

            <Drawer
                anchor="right"
                open={isDrawerOpen}
                onClose={toggleDrawer(false)}
            >
                {drawerContent}
            </Drawer>
        </div>
    )
}
