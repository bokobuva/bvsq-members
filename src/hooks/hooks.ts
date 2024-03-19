import { useEffect, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";


export const useFetchHistory = (id:number, api: string) => {
  const [isLoadMoreBtnDisabled, setIsLoadMoreBtnDisabled] = useState<boolean>(false)

  const handleFetch = async ({ pageParam }: { pageParam: number; }) => {
    const fetchedData = await axios.get(`/api/members/${id}/${api}`,  {
        params:{
          limit: 10,
          offset: pageParam
        }
      }
    ).then((res) => res.data)
    return fetchedData
  }
  
  const { data, fetchNextPage, isFetchingNextPage} = useInfiniteQuery({ 
    queryKey: [api], 
    queryFn: handleFetch,
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = lastPage.length ? allPages.length : undefined;
      return nextPage;
    },
  });

  useEffect(() => {

    setIsLoadMoreBtnDisabled(data?.pages[data?.pages.length - 1].length < 10 ? true : false )

  }, [data])

  return {
      history: data && data.pages,
      fetchNextPage,
      isFetchingNextPage,
      isLoadMoreBtnDisabled,
   }
}
