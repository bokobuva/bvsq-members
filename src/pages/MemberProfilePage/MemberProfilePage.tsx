import MemberInfoSection from "../../components/Shared/MemberInfoSection/MemberInfoSection"
import ProtectedPageSection from "../../components/Shared/ProtectedPageSection/ProtectedPageSection"
import { useParams } from "react-router-dom"
import { Members } from "../../mock/dummyData"
import { Box } from "@chakra-ui/react"

const MemberProfilePage = () => {

  const { name } = useParams()

  const USER = Members.find(user => user.name === name)

  return (
    <>
      <MemberInfoSection isMyProfile={false} user={USER}/>
      <ProtectedPageSection>
        <Box />
      </ProtectedPageSection>
    </>
  )
}

export default MemberProfilePage