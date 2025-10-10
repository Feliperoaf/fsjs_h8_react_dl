import { createContext, useState } from "react"

const UserTokenContext = createContext()

export default  function UserTokenProvider({ children }) {

  const [userLog, setUserLog] = useState(null)
  const userToken = {userLog, setUserLog}

  return (
    <UserTokenContext.Provider value={userToken} >
      {children}
    </UserTokenContext.Provider>
  )
}

export { UserTokenContext }
