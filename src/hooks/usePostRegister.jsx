import { useMutation } from "@tanstack/react-query";
import { postRegisterFunc } from "../functions/postRegisterFunc";

export const usePostRegister = () => {
  const { mutate, isPending, isError, isSuccess } = useMutation({
    mutationKey: ["post-register"],
    mutationFn: (data) => postRegisterFunc(data),
  });
  return { mutate, isPending, isError, isSuccess };
};