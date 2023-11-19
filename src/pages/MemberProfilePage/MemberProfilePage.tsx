import { useParams } from "react-router-dom"
import { Members } from "../../mock/dummyData"
import ProfilePageContent from "../../components/Shared/ProfilePageContent/ProfilePageContent"

const MemberProfilePage = () => {

  const { name } = useParams()

  const USER = Members.find(user => user.name === name)

  return <ProfilePageContent isMyProfile={false} user={USER} />
}

export default MemberProfilePage