// import React from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";

// export const useFetchHistory = (api: string) => {
export const useFetchHistory = (api: string) => {
  const handleFetch = async ({ pageParam }: { pageParam: number; }) => {
    const data = await axios.get(`https://jsonplaceholder.typicode.com/${api}`,  {
        params:{
          _page: pageParam
        }
      }
    ).then((res) => res.data)
    return data
  }
  
  const { data, fetchNextPage, isFetchingNextPage} = useInfiniteQuery({ 
    queryKey: ["history"], 
    queryFn: handleFetch,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = lastPage.length ? allPages.length + 1 : undefined;
      return nextPage;
    },
  });

  return {
     history: data && data.pages,
     fetchNextPage,
     isFetchingNextPage,
   }
}
