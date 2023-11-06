import MemberInfoSection from '../MemberInfoSection/MemberInfoSection'
import ProtectedPageSection from '../ProtectedPageSection/ProtectedPageSection'
import { ProfilePageProps } from '../../../utils/types'

const ProfilePageContent = (props: ProfilePageProps) => {
  return (
    <>
      <MemberInfoSection {...props}/>
      <ProtectedPageSection />
    </>
  )
}

export default ProfilePageContent