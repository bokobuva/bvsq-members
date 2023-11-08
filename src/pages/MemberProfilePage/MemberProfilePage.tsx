import MemberInfoSection from "../../components/Shared/MemberInfoSection/MemberInfoSection"
import ProtectedPageSection from "../../components/Shared/ProtectedPageSection/ProtectedPageSection"
import { useParams } from "react-router-dom"
import { Members } from "../../mock/dummyData"

const MemberProfilePage = () => {

  const { name } = useParams()

  const USER = Members.find(user => user.name === name)

  console.log("USER", USER)
  console.log("memberName", name)

  return (
    <>
      <MemberInfoSection isMyProfile={false} user={USER}/>
      <ProtectedPageSection />
    </>
  )
}

export default MemberProfilePage