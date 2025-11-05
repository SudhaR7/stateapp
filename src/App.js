import React, { createContext, useState } from "react";
import Content from "./components/Content";

export let UserContext=createContext()
function App() {
  let [user,setUser]=useState({uname:'ABC',email:'abc@gmail.com'})
  
  //console.log(UserContext);
  
  return (
    <UserContext.Provider value={{user}}>
      <div>
          <Content/>
       </div>
    </UserContext.Provider>
    
  );
}

export default App;