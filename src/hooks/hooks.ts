import { useEffect, useState, useContext } from "react";
import { AxiosResponse } from "axios";
import {
  UserProfileProps,
  MemberProps,
  TierDataProps,
  TierImageProps
} from "../utils/types";
import { Members, TierData } from "../mock/dummyData";
import { Context } from "../context/ContextProvider";


// import { useMutation } from "@tanstack/react-query";

// FETTCHING DATA THE OLD CLASSIC WAY

//fetching the Profile Data for the user that has logged in
export const useFetchUserProfileData = (ID: string) => {
  const [userData, setUserData] = useState<MemberProps>();

  const handleFetchUserData = async (data: MemberProps[]): Promise<void> => {
    const response = await data.find(
      (member: { id: string }) => member.id === ID
    );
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

export const useFetchTierData = (ID: string) => {
  // const [tierData, setTierData] = useState<TierDataProps>({});

  const { tierData, setTierData } = useContext(Context)

  const handleFetchData = async (data: TierDataProps | any): Promise<void> => {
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

export const useFetchTierImage = (ID: string, tier:string ) => {
  const [tierImage, setTierImage] = useState<string>("")

  const handleFetchImage = async (data: TierDataProps | any): Promise<void> => {
    const response = await data[tier].arr.find((el:TierImageProps) => el.imageId === ID)
    setTierImage(response)
  }

  useEffect(() => {
    // setTimeout(() => {
      handleFetchImage(JSON.parse(TierData))
    // }, 2000)
  }, [])

  return { tierImage }
}


export const useDeleteTierImage = (ID: string, tier: string ) => {

  const handleDelete = () => TierData[tier].arr.filter(item => item.imageId !== ID)

  useEffect(() => {
    setTimeout(() => {
      handleDelete()
    }, 2000)
  }, [])

  return TierData 
}

// REACT QUERY TRYOUTS
