import MemberInfoSection from '../MemberInfoSection/MemberInfoSection'
import { IsMyProfileProps } from '../../../utils/types'
import Overview from './OverView'

const ProfilePageContent = (props: IsMyProfileProps) => {
  return (
    <>
      {/* first section in a profile page */}
      <MemberInfoSection
        isMyProfile={props.isMyProfile} 
        user={props.user}
      />
      {/* all the history and tier related data of the profile page*/}
      <Overview {...props.user}/>
    </>
  )
}

export default ProfilePageContent