import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { auth } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { db } from "../../firebase";
import { doc,getDoc } from "firebase/firestore";

const AuthContext = React.createContext();

export function useAuth() {
    return useContext(AuthContext);
}

function AuthWrapper({ children }) {

    const [userData, setUserData] = useState(null);
    const [loading, setLoading ] = useState(true);

    useEffect(() => {

     const unsubscribe =  onAuthStateChanged(auth, async (currentUser) => {
            setLoading(true)
            if (currentUser) {
                const docRef = doc(db, "users", currentUser?.uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    const { profile_pic, name, email } = docSnap.data();
                    console.log("user",docSnap.data())
                    setUserData({
                        id: currentUser.uid,
                        profile_pic,
                        email,
                        name
                    })
                  console.log("user data added")
                }
            }
          setLoading(false);  
        })
        return ()=>{
            unsubscribe()
        }
    },[])



    return <AuthContext.Provider value={{ setUserData, userData , loading }}>
        {children}
    </AuthContext.Provider>
}

export default AuthWrapper;