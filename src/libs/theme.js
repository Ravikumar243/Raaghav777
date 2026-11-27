export const changeTheme = (mode, setTheme) => {
    setTheme(mode);
    localStorage.setItem("theme", mode);
    document.documentElement.setAttribute("data-theme", mode);
};