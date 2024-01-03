import { useEffect, useState, useContext } from "react";
import axios, { AxiosResponse } from "axios";
import {
  UserProfileProps,
  MemberProps,
  TierProps,
  TierImageProps
} from "../utils/types";
import { Members, TierData } from "../mock/dummyData";
import { Context } from "../context/ContextProvider";
import { useQuery, useMutation } from "@tanstack/react-query";


// import { useMutation } from "@tanstack/react-query";

// FETTCHING DATA THE OLD CLASSIC WAY

//fetching the Profile Data for the user that has logged in
export const useFetchUserProfileData = (ID: number) => {
  const [userData, setUserData] = useState<MemberProps>();

  const handleFetchUserData = async (data: MemberProps[]): Promise<void> => {
    const response = await data.find((member => member.id === ID))
    setUserData(response);
  };

  useEffect(() => {
    setTimeout(() => {
      handleFetchUserData(Members);
    }, 2000);
  }, []);

  return { userData };
};

// Fetching the Array Data for the All members page
export const useFetchAllMemebers = (_dataArr: MemberProps[] | any) => {
  const [dataArr, setDataArr] = useState<MemberProps[] | any>([]);

  const handleFetchData = async (data: MemberProps[] | any): Promise<void> => {
    const response: AxiosResponse<UserProfileProps> = await data;
    setDataArr(response);
  };

  useEffect(() => {
    setTimeout(() => {
      handleFetchData(_dataArr);
    }, 2000);
  }, []);

  return { dataArr };
};

export const useFetchTierData = (ID: number) => {

  const { tierData, setTierData } = useContext(Context)

  const handleFetchData = async (data: TierProps[] | any): Promise<void> => {
    const response = await data
    setTierData(JSON.parse(response));
  };

  useEffect(() => {
    setTimeout(() => {
      handleFetchData(TierData);
    }, 2000);
  }, []);

  return { tierData };
};


export const useFetchTierImage = (ID: number, index:number) => {
  const [tierImage, setTierImage] = useState<TierImageProps | undefined>()
  const data = JSON.parse(TierData)
  console.log("data", data)

  const handleFetchImage = async (data: TierProps[]): Promise<void> => {
    const response = await data[+index -1].images.find((el:TierImageProps) => el.id === ID)
    setTierImage(response)
  }

  useEffect(() => {
    // setTimeout(() => {
      handleFetchImage(data)
    // }, 6000)
  }, [])

  return { tierImage }
}


// export const useDeleteTierImage = (tierId: string, ID: string) => {
//   const { tierData, setTierData } = useContext(Context)

//   const handleDelete = () => {
//     setTierData(tierData.map(tier => tier.tierId === tierId ? ({...tier, arr: tier.arr.filter(image => image.imageId !== ID)}) : tier))
//     // }}))
//   }

//   useEffect(() => {
//     setTimeout(() => {
//       handleDelete()
//     }, 2000)
//   }, [])

//   return { tierData }
// }

// REACT QUERY TRYOUTS





  // const deletePost = useMutation((id) => {
  //   return axios.delete(`http://localhost:3004/posts/${id}`);
  // });

  // const mutation = useMutation({
  //   mutationFn: (newTodo) => {
  //     return axios.post('/todos', newTodo)
  //   },
  // })