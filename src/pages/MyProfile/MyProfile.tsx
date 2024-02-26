import { useContext } from "react";
import ProfilePageContent from "../../components/Shared/ProfilePageContent/ProfilePageContent"
import { Context } from "../../context/ContextProvider";
import { MemberProps } from "../../utils/types";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { IsMyProfileProps } from "../../utils/types";

const MyProfile = () => {

  const { session } = useContext(Context)

  const { data: userData } = useQuery<MemberProps, Error>({ 
    queryKey: ["member", session.id], 
    queryFn: () =>
      axios.get<IsMyProfileProps>(`/api/members/${session.id}`).then((res) => res.data),
  });

  console.log("userData", userData)

  return (
      userData &&
      <ProfilePageContent isMyProfile={true} {...userData} />
    )
}

export default MyProfile