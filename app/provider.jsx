
"use client"
import { useUser } from '@clerk/nextjs';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { UserDetailContext } from '../context/UserDetailContext';
import {SelectedChapterIndexContext} from '../context/SelectedChapterIndexContext'

function Provider({ children }) {
    const { user } = useUser();
    const [userDetailed, setUserDetailed] = useState(null);
     const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);

    useEffect(() => {
        if (user) createNewUser();
    }, [user]);

    const createNewUser = async () => {
        try {
            const result = await axios.post('/api/user', {
                name: user?.fullName,
                email: user?.primaryEmailAddress?.emailAddress,
            });
            console.log(result.data);
            setUserDetailed(result.data);
        } catch (err) {
            console.error('createNewUser error', err?.response?.data ?? err.message ?? err);
        }
    };

    return (
        <UserDetailContext.Provider value={{ userDetailed, setUserDetailed }}>
        <SelectedChapterIndexContext.Provider value={{selectedChapterIndex, setSelectedChapterIndex}}>
        <div>{children}</div>
        </SelectedChapterIndexContext.Provider>
        </UserDetailContext.Provider>
    );
}

export default Provider;