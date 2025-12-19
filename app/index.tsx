// app/index.tsx

import { useState } from "react";
import AccountScreen from "../src/screens/account";
import AddressScreen from "../src/screens/address";
import LoginScreen from "../src/screens/login";
import RegisterScreen from "../src/screens/register";

export default function Index() {
  const [screen, setScreen] = useState("account");

  // Màn hình Login
  if (screen === "login") {
    return (
      <LoginScreen 
        goBack={() => setScreen("account")} 
        goRegister={() => setScreen("register")}
      />
    );
  }

  // Màn hình Register
  if (screen === "register") {
    return (
      <RegisterScreen 
        goBack={() => setScreen("account")} 
        goLogin={() => setScreen("login")}
      />
    );
  }

  // Màn hình Address
  if (screen === "address") {
    return (
      <AddressScreen 
        goBack={() => setScreen("account")} 
      />
    );
  }

  // Màn hình Account (mặc định)
  return (
    <AccountScreen 
      goLogin={() => setScreen("login")} 
      goRegister={() => setScreen("register")}
      goAddress={() => setScreen("address")}
    />
  );
}