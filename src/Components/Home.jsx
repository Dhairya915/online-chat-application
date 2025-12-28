import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';
import { storage } from '../../firebase';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import ChatPanel from './ChatPanel';
import ChatWindow from './ChatWindow';

function Home(props) {
  const setIsLoggedIn = props.setIsLoggedIn
  const handleChange = (e) => {
    const img = e.target.files[0];

    //address
    const storageRef = ref(storage, "/profile" + Math.random());

    //storage task
    const uploadTask = uploadBytesResumable(storageRef, img);
    uploadTask.on("state_changed", progressCB, errorCB, finishedCB);
    //upload
    function progressCB(data) {
      console.log("data", data);
    }
    //if error
    function errorCB(err) {
      console.log("error", err);
    }
    //on success
    function finishedCB(success) {
      console.log("success", success);
      getDownloadURL(uploadTask.snapshot.ref).then(function (url) {
        console.log(url);
      })
    }


  }

  return (
    <main className=' h-screen bg-[#E3E1DB]'>
      {/* <h2>home page</h2>
      <input type="file"
       accept='image/png image/jpeg image/webp'
       onChange={handleChange}
       className='border-solid'></input> */}
      <div className="bg-background  h-[100vh] shadow-md flex">
        {/* conditional rehne waale hai -> chat list , profile */}
        <ChatPanel/>

        <ChatWindow></ChatWindow>
        {/* <div>Empty Chat</div>:<div>Individual Chat</div> */}
      </div>


    </main>
  )
}

export default Home