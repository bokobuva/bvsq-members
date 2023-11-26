// import { useEffect, useState, useContext } from "react"
import { useEffect, useState } from "react"
import { AxiosResponse } from "axios"
import { UserProfileProps, MemberProps } from "../utils/types"
import { Members } from "../mock/dummyData"
// import { Context } from "../context/ContextProvider"


// const { session } = useContext(Context)
// const { statusText } = session


// export const useAuth = () => {
//   const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
//   //TO-DO create API call to verify user is authenticated and return that state or error



//   console.log("session", session)
//   console.log("isAuthenticated", isAuthenticated)
//   console.log("statusText", statusText)

//   useEffect(() => {

//     statusText === "OK" ? setIsAuthenticated(true) : setIsAuthenticated(false)

//   }, [])

  

//   return {isAuthenticated, setIsAuthenticated}
// }

export const useFetchUserProfileData = (ID: string) => {

  const [userData, setUserData] = useState<MemberProps>() 

  const handleFetchUserData = async (data: MemberProps[]): Promise<void> => {
    const response = await data.find((member: { id: string }) => member.id === ID);
    setUserData(response)
  };  

  useEffect(() => {

    setTimeout(() => {
      handleFetchUserData(Members)
    }, 2000)

  }, [])

  return { userData }
}





export const useFetchArrayOfData = (_dataArr: MemberProps[] | any) => {

  const [dataArr, setDataArr] = useState<MemberProps[] | any>([]) 

  const handleFetchData = async (data: MemberProps[] | any): Promise<void> => {
    const response: AxiosResponse<UserProfileProps> = await data;
    setDataArr(response)
  };

  useEffect(() => {

    setTimeout(() => {
      handleFetchData(_dataArr)
    }, 2000)

  }, [])

  return { dataArr }
}