// import { useEffect, useState, useContext } from "react"
import { useEffect, useState } from "react"
import { AxiosResponse } from "axios"
import { UserProfileProps, MemberProps } from "../utils/types"
import { Members } from "../mock/dummyData"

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