function NavBar({setPage,loggedIn,logout})
{
    return(
        <nav className="navBar">
            <h2>Student Portal</h2>
            <div>
                <button onClick={()=>setPage("home")}>Home</button>
                <button onClick={()=>setPage("courses")}>Courses</button>
                <button onClick={()=>setPage("contact")}>Contact</button>

                {!loggedIn ? (
                    <button onClick={()=>setPage("login")}>Login</button>
                ):(
                    <button onClick={logout}>Logout</button>               
                )}
                
            </div>
        </nav>
    )
}
export default NavBar;