import MemberInfoSection from '../Shared/MemberInfoSection/MemberInfoSection'
import ProtectedPageSection from '../Shared/ProtectedPageSection/ProtectedPageSection'

export type ProfilePageProps = {
  isMyprofile: boolean
}

const ProfilePageContent = (props: ProfilePageProps) => {
  return (
    <>
      <MemberInfoSection {...props}/>
      <ProtectedPageSection />
    </>
  )
}

export default ProfilePageContent