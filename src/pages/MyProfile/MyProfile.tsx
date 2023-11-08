import MemberInfoSection from "../../components/Shared/MemberInfoSection/MemberInfoSection"
import ProtectedPageSection from "../../components/Shared/ProtectedPageSection/ProtectedPageSection"
import { USER } from "../../mock/dummyData"

const MyProfile = () => {
  return (
    <>
      <MemberInfoSection isMyProfile={true} user={USER}/>
      <ProtectedPageSection />
    </>
  )
}

export default MyProfile