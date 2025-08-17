import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile, } from 'firebase/auth';
import { auth } from '../Firebase/firebase.config';
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loader, setLoader] = useState(true)
  const googleProvider = new GoogleAuthProvider()




  const createUser = (email, password) => {
    setLoader(true)
    return createUserWithEmailAndPassword(auth, email, password)
  }
  const signIn = (email, password) => {
    setLoader(true)
    return signInWithEmailAndPassword(auth, email, password)
  }

  const signInWithGoogle = () => {
    setLoader(true)
    return signInWithPopup(auth, googleProvider)
  }
  const handleSignOut = () => {
    setLoader(true)
    signOut(auth).then(() => {
      console.log("signout successfull")
      setUser(null)
    })
      .catch((error) => {
        console.log(error.message)
      });
  }

  
  const updateUserProfile = (name, photo) => {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    })
  }


  const userInfo = {
    createUser,
    user,
    setUser,
    loader,
    signIn,
    handleSignOut,
    signInWithGoogle,
    updateUserProfile

  }


 useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    if (currentUser) {
      try {
        // ✅ get user info from backend
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/users/${currentUser.email}`
        );
        const dbUser = await res.json();

        // ✅ merge firebase user with backend membership
        setUser({
          ...currentUser,
          membership: dbUser.membership || "free",
        });
      } catch (err) {
        console.error("Error fetching user from backend:", err);
        setUser(currentUser); // fallback
      }
    } else {
      setUser(null);
    }
    setLoader(false);
  });

  return () => unsubscribe();
}, []);


  // useEffect(() => {
  //   fetch('https://assignment-10-server-sigma.vercel.app/listings')
  //     .then(res => res.json())
  //     .then(data => {
  //       const total = data.reduce((acc, curr) => acc + (curr.likeCount || 0), 0);
  //       setTotalLikesCount(total);
  //     })

  // }, []);

  return (
    <AuthContext.Provider value={userInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;