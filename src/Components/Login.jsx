import React from 'react'
import { FingerprintPattern, LogIn as LoginIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { auth, db } from '../../firebase';
import { GoogleAuthProvider } from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { useAuth } from './AuthContext';


async function createUser(authData) {
  const userObject = authData.user;
  const { uid, photoURL, displayName, email } = userObject;

  await setDoc(doc(db, "users", uid), {
    email,
    profile_pic: photoURL,
    name: displayName
  })

  console.log("user data is added");

}


function Login() {
  
  const { setUserData , userData } = useAuth();

  const navigate = useNavigate();

  const handleInput = async () => {

    const result = await signInWithPopup(auth, new GoogleAuthProvider);
    await createUser(result)
    navigate("/");
  }
  return (
    <>
      <div className="h-50 bg-primary">
        <div className='flex ml-40 pt-10 items-center gap-4' >
          <img src={"/image.png"} className='w-13 h-13' />
          <div className='uppercase font-medium'>Whatsapp</div>
        </div>
      </div>


      <div className='bg-background h-[calc(100vh-200px)] flex justify-center items-center relative' >
        <div className='bg-white h-[90%] w-[60%] shadow-2xl flex flex-col justify-center items-center gap-4  absolute -top-[65px]'>
          <FingerprintPattern className='h-20 w-20' strokeWidth={1} />
          <div className='font-bold  text-3xl'>Sign In</div>
          <div>Sign in with your google account to get started</div>
          <button className='flex gap-2 items-center bg-primary p-1.5 m-1 rounded-sm hover:bg-primaryDense' onClick={handleInput}>
            <div>
              Sign in with Google
            </div>
            <LoginIcon />
          </button>

        </div>
      </div>
    </>
  )
}

export default Login