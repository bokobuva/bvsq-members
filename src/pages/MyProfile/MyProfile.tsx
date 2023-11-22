import { USER } from "../../mock/dummyData"
import ProfilePageContent from "../../components/Shared/ProfilePageContent/ProfilePageContent"
import { useFetchUserProfileData } from "../../hooks/hooks";

const MyProfile = () => {

  const { userData } = useFetchUserProfileData(USER.id)

  return (
      userData && 
      <ProfilePageContent isMyProfile={true} user={userData} />
    )
}

export default MyProfile