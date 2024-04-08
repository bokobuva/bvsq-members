import { useContext } from "react"
import { Navigate, useParams } from "react-router-dom"
import ProfilePageContent from "../../components/Shared/ProfilePageContent/ProfilePageContent"
import { MemberProps } from "../../utils/types"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { IsMyProfileProps } from "../../utils/types"
import { Context } from "../../context/ContextProvider"

const MemberProfilePage = () => {
  const { id } = useParams()
  const { session } = useContext(Context)

  const { data: userData } = useQuery<MemberProps, Error>({ 
    queryKey: ["member", id], 
    queryFn: () =>
      axios.get<IsMyProfileProps>(`/api/members/${id}`).then((res) => res.data),
  });

  if(userData?.message === "Record not found") return <Navigate to="/auth/error" />

  return (userData && session && id &&
    <ProfilePageContent isMyProfile={session.id === +id} {...userData} />
  )
}

export default MemberProfilePage