import { useState } from 'react'

const DarkModeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
   
  };



  return (
    <div className={`theme-box ${isDakMode ? "dark-mode" : "light-mode"}`} >
      <h2>{ isDarkMode ? "어두운" : "밝은" }</h2>
      <p>상태값(isDarkMode): {isDarkMode.toString()}  </p>
      <button onClick={toggle-btn}>{ isDarkMode ? "어두운" : "밝은" }</button>

    </div>
  )
}

export default DarkModeToggle;