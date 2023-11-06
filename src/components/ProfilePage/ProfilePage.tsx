import MemberInfoSection from '../Shared/MemberInfoSection/MemberInfoSection'
import ProtectedPageSection from '../Shared/ProtectedPageSection/ProtectedPageSection'
import { ProfilePageProps } from '../../utils/types'

const ProfilePageContent = (props: ProfilePageProps) => {
  return (
    <>
      <MemberInfoSection {...props}/>
      <ProtectedPageSection />
    </>
  )
}

export default ProfilePageContent