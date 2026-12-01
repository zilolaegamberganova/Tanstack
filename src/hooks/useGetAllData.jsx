import { useQuery } from "@tanstack/react-query";
import { getAllData } from "../functions/getAllData";

export const useGetAllData = () => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["getData"],
    queryFn: getAllData,
  });
  return { data, isPending, isError };
};