import {createContext, useState } from "react"

export const UserContext = createContext(null);

function AuthProvider({children}) {
    const [user,setUser] = useState(null);
  return (
    <div>
      <UserContext.Provider value={{user,setUser}}>
        {children}
      </UserContext.Provider>
    </div>
  )
}

export default AuthProvider
