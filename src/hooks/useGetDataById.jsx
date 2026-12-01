import { useQuery } from "@tanstack/react-query";
import { getDataById } from "../functions/getDataById";

export const useGetDataById = (id) => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["getDataById", id],
    queryFn: () => getDataById(id),
    enabled: !!id,
  });
  return { data, isPending, isError };
};