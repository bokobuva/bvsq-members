import { USER } from "../../mock/dummyData"
import ProfilePageContent from "../../components/Shared/ProfilePageContent/ProfilePageContent"

const MyProfile = () => {
  return <ProfilePageContent isMyProfile={true} user={USER} />
}

export default MyProfile