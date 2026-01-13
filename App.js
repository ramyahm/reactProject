import { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import NavBar from './NavBar';
import Home from './Home';
import Login from './Login';
import Register from "./Regisster";
import ForgotPassword from "./ForgotPassword";
import Courses from "./Course";
import Contact from "./Contact";


function App() {
    const[page, setPage]=useState("home");
    const[loggedIn, setLoggedIn]=useState(false);

    const handleLogout=()=>{
        setLoggedIn(false);
        setPage("home");
    }

    // const renderPage=()=>{
    //     switch(page){
    //         case "login":
    //         return <Login setPage={setPage} />
    //         case "register":
    //             return <Register/>
    //         case "forgot":
    //         return <ForgotPassword/>
    //         case "courses":
    //             return<Courses/>

    //         case "contact":
    //             return <Contact/>
    //             default:
    //                 return <Home/>
    //     }
    // };
    // return(
    //     <>
    //         <NavBar setPage={setPage}/>
    //         {renderPage()}
    //     </>
    // );


    return(
        <>
            <NavBar setPage={setPage}
            loggedIn={loggedIn}
            logout={handleLogout}/>

            {page==="home" && <Home/>}
            {page=== "login" &&(
                <Login
                setPage={setPage}
                onLoginSuccess={()=>{
                    setLoggedIn(true);
                    setPage("courses")
                }}
                />
            )}

           {page === "register" &&
           <Register setPage={setPage}/>}

           {page === "forgot" &&
           <ForgotPassword setPage={setPage}/>}

           {/* {page === "courses" &&
           <Courses setPage={setPage}/>} */}

           {page === "courses" && (loggedIn ?
           <Courses/> : <Login/>)}

           {page === "contact" &&
           <Contact setPage={setPage}/>}

        </>
    );
 
}

export default App;
