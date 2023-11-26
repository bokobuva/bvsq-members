import { useState } from 'react'
import MemberInfoSection from '../MemberInfoSection/MemberInfoSection'
import { ProfilePageProps } from '../../../utils/types'
import OverviewTab from '../ProfilePageTabs/OverviewTab'
import GalleryTab from '../ProfilePageTabs/GalleryTab'
import TierTab from '../ProfilePageTabs/TierTab'

const ProfilePageContent = (props: ProfilePageProps) => {

  const [tabIndex, setTabIndex] = useState<number>(0)

  const componentArr = [ 
    <OverviewTab {...props.user}/>,
    <GalleryTab {...props.user}/>,
    <TierTab {...props.user}/> 
  ]

  const handleChangeTabIndex = (argTabIndex: number) => {
    setTabIndex(argTabIndex)
  }

  return (
    <>
      {/* first section in a profile page */}
      <MemberInfoSection
        handleChangeTabIndex={handleChangeTabIndex} 
        tabIndex={tabIndex}
        isMyProfile={props.isMyProfile} 
        user={props.user}
      />
      {/* tabs in profile page */}
      {componentArr[tabIndex]}
    </>
  )
}

export default ProfilePageContent