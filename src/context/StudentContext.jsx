import { createContext, useState } from "react";
// export const studentContext=createContext(null);

export function StudentProvider({children}){

    const [students,setStudents]=useState({ id: 1, name: "Arun" },
  { id: 2, name: "Priya" },
  { id: 3, name: "Kumar" });

   const contextValue={students,setStudents};

   return(
    <studentContext.Provider value={contextValue} >{children}</studentContext.Provider>
   );

}



