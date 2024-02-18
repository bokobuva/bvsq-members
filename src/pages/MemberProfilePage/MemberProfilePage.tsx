import { useParams } from "react-router-dom"
import ProfilePageContent from "../../components/Shared/ProfilePageContent/ProfilePageContent"
import { MemberProps } from "../../utils/types"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { IsMyProfileProps } from "../../utils/types"

const MemberProfilePage = () => {
  const { id } = useParams()

  const { data: userData } = useQuery<MemberProps, Error>({ 
    queryKey: ["member", id], 
    queryFn: () =>
      axios.get<IsMyProfileProps>(`/api/members/${id}`).then((res) => res.data),
  });


  return (userData && 
    <ProfilePageContent isMyProfile={false} {...userData} />
  )
}

export default MemberProfilePage