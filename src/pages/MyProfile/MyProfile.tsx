import { useContext, useEffect, useState } from "react";
// import { USER } from "../../mock/dummyData"
import ProfilePageContent from "../../components/Shared/ProfilePageContent/ProfilePageContent"
// import { useFetchUserProfileData } from "../../hooks/hooks";
import { Context } from "../../context/ContextProvider";
import { MemberProps } from "../../utils/types";
import { Members } from "../../mock/dummyData";

const MyProfile = () => {
  const [userData, setUserData] = useState<MemberProps>();

  const { session } = useContext(Context)
  // const { userData } = useFetchUserProfileData(session.id)

  const handleFetchUserData = async (data: MemberProps[]): Promise<void> => {
    const response = await data.find((member => member.id === session.id))
    setUserData(response);
  };

  useEffect(() => {

    session && handleFetchUserData(Members)

  }, [session])

  return (
      userData &&
      <ProfilePageContent isMyProfile={true} {...userData} />
    )
}

export default MyProfile