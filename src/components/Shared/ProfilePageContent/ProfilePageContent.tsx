import { useState } from 'react'
import MemberInfoSection from '../MemberInfoSection/MemberInfoSection'
import { ProfilePageProps } from '../../../utils/types'
import OverviewTab from '../ProfilePageTabs/OverviewTab'
import GalleryTab from '../ProfilePageTabs/GalleryTab'
import TierTab from '../ProfilePageTabs/TierTab'

const ProfilePageContent = (props: ProfilePageProps) => {

  const [tabIndex, setTabIndex] = useState<number>(0)

  const componentArr = [ <OverviewTab />, <GalleryTab />, <TierTab /> ]

  const handleChangeTabIndex = (argTabIndex: number) => {
    setTabIndex(argTabIndex)
  }

  return (
    <>
      <MemberInfoSection
        handleChangeTabIndex={handleChangeTabIndex} 
        tabIndex={tabIndex}
        isMyProfile={props.isMyProfile} 
        user={props.user}
      />
      {/*  */}
      <>
        {componentArr[tabIndex]}
      </>

    </>
  )
}

export default ProfilePageContent