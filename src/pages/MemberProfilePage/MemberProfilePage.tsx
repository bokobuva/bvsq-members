import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import ProfilePageContent from "../../components/Shared/ProfilePageContent/ProfilePageContent"
// import { useFetchUserProfileData } from "../../hooks/hooks"
import { MemberProps } from "../../utils/types"
import { Members } from "../../mock/dummyData"

const MemberProfilePage = () => {
  const { id } = useParams()
  const [userData, setUserData] = useState<MemberProps>();

  const handleFetchUserData = async (data: MemberProps[], userId: number): Promise<void> => {
    const response = await data.find((member => member.id === userId))
    setUserData(response);
  };

  useEffect(() => {

    id && handleFetchUserData(Members, +id)

  }, [])

  return (userData && 
    <ProfilePageContent isMyProfile={false} {...userData} />
  )
}

export default MemberProfilePage