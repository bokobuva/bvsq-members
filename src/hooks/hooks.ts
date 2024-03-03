// import React from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { HistoryMessageProps } from "../utils/types";
import axios from "axios";
import { InfiniteData } from "@tanstack/react-query";

export const useFetchHistory = (api: string) => {
  const handleFetch = async ({ pageParam }: {pageParam: number}) => {
    const data = await axios.get<InfiniteData<HistoryMessageProps[], unknown> | undefined>(`https://jsonplaceholder.typicode.com/${api}`,
      {
        params:{
          _page: pageParam
        }
      }
    ).then((res) => res.data)
    return data
  }
    
  
  const { data, fetchNextPage } = useInfiniteQuery<InfiniteData<HistoryMessageProps[], unknown> | undefined>({ 
    queryKey: ["history"], 
    queryFn: handleFetch,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPAges) => allPAges.length + 1
  });

  return {
     data: data && data.pages,
     fetchNextPage
   }
}
