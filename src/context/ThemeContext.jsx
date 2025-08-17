import {createContext,useContext,useState} from "react"

const ThemeContext=createContext()

export const ThemeProvider=({children})=>{
const [theme,setTheme]=useState(localStorage.getItem("theme")==="dark")

function toggleTheme(){
    setTheme((prev)=>!prev)
}
    return (
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme=()=>useContext(ThemeContext)