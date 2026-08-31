import React, { ReactNode, useState } from "react";
import { Member } from "../../libs/types/member";
import { GlobalContext } from "../hooks/useGlobals";

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authMember, setAuthMemberState] = useState<Member | null>(() => {
    const memberData = localStorage.getItem("memberData");

    return memberData ? JSON.parse(memberData) : null;
  });

  const setAuthMember = (member: Member | null) => {
    setAuthMemberState(member);

    if (member) {
      localStorage.setItem("memberData", JSON.stringify(member));
    } else {
      localStorage.removeItem("memberData");
    }
  };
  return (
    <GlobalContext.Provider
      value={{
        authMember,
        setAuthMember,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;
