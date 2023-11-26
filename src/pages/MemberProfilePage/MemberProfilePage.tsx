import { useParams } from "react-router-dom"
import ProfilePageContent from "../../components/Shared/ProfilePageContent/ProfilePageContent"
import { useFetchUserProfileData } from "../../hooks/hooks"

const MemberProfilePage = () => {

  const { id } = useParams()

  const { userData } = useFetchUserProfileData(id || "")

  return (userData && 
    <ProfilePageContent isMyProfile={false} user={userData} />
  )
}

export default MemberProfilePage