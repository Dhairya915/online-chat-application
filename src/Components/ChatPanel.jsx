import React, { useState } from 'react'
import { useEffect } from 'react';
import { db } from '../../firebase';
import { getDocs, collection } from 'firebase/firestore';
import { CircleFadingPlus, MessageSquare, UserRound, ArrowLeft } from 'lucide-react';
import Profile from './Profile';
import UserCard from './UserCard';



function ChatPanel() {
    const [users, setUsers] = useState([]);
    const [isLoading, setLoading] = useState(true);
    const [showProfile, setShowProfile] = useState(false);

    useEffect(() => {
        const getUsers = async () => {

            const data = await getDocs(collection(db, "users"));
            // console.log(data.docs.length)
            const arrayOfUser = data.docs.map((docs) => { return { data: docs.data(), id: docs.id } })
            // console.log("13", arrayOfUser);
            setUsers(arrayOfUser);
            setLoading(false);
        };

        getUsers();
    }, []);

    const onBack = () => { setShowProfile(false) }

    if (showProfile == true) {
        return <Profile onBack={onBack} />
    }

    return (
        <div className='bg-white w-[30vw]'>
            <div className='bg-backgrpund py-2 px-4 flex justify-between items-center gap-2 '>
                <button onClick={() => { setShowProfile(true) }}>

                    <img src={"/profile.png"} className="w-10 w-10 rounded-full object-cover" />
                </button>
                <div className='flex items-end justify-center gap-6 mx-4'>
                    <CircleFadingPlus className='w-6 h-6' />
                    <MessageSquare className='w-6 h-6' />
                    <UserRound className='w-6 h-6' />
                </div>
            </div>

            {/*Chat panel*/}
            {
                isLoading ? <div>...loading</div> :
                    <div className='flex flex-col gap-0.5 '>
                        {users.map(userObject => <UserCard userObject={userObject} key={userObject.id}/>)}
                    </div>
            }

        </div>
    )
}

export default ChatPanel