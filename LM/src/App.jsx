import Login from "./Pages/Login";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { createContext, useState } from "react";
import Users from "./utils/users";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Home from "./Components/Home/Home";
export const userContext = createContext();

export function App() {
   let navigate=useNavigate()
  const [crediantials, setCrediantials] = useState({
    userName: "",
    Password: "",
  });
  let count = 0;
 
  function UserLogin() {
    try {
      const user = Users.find(function (user) {
        let clientUserName = crediantials.userName;
        let DBuserName = user.firstName;
        let clientPasssword = crediantials.Password;
        let DBpassword = user.password;
        // console.log(crediantials)
        // console.log(clientPasssword,clientUserName,DBpassword,DBuserName)

        return clientPasssword === DBpassword && clientUserName === DBuserName;
      });

      if (user) {
        navigate("/home",{state:user})
      } else {
        alert("No user found");
      }
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <>
      <userContext.Provider
        value={{ UserLogin, crediantials, setCrediantials }}
      >
     
          <Header />
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="" element={<Login />} />
            <Route path="" element={<Footer />}/>
          </Routes>
          
     
      </userContext.Provider>
    </>
  );
}
