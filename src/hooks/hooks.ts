import { useEffect, useState } from "react"
import { AxiosResponse } from "axios"
import { UserProfileProps, MemberProps } from "../utils/types"
import { Members } from "../mock/dummyData"

export const useFetchUserProfileData = (ID: string) => {

  const [userData, setUserData] = useState<UserProfileProps | any>() 

  const handleFetchUserData = async (data: MemberProps[] | any): Promise<void> => {
    const response: AxiosResponse<UserProfileProps> = await data.find((member: { id: string }) => member.id === ID);
    setUserData(response)
  };

  useEffect(() => {

    setTimeout(() => {
      handleFetchUserData(Members)
    }, 2000)

  }, [])

  return { userData }
}