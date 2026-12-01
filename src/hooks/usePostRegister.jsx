import { useMutation } from "@tanstack/react-query";
import { postRegisterFunc } from "../functions/postRegisterFunc";

export const usePostRegister = () => {
  const { mutate, isPending, isError, isSuccess } = useMutation({
    mutationKey: ["post-register"],
    mutationFn: (data) => postRegisterFunc(data),
    onSuccess: (data) => {
      console.log("Muvaffaqiyatli:", data);
      alert("Muvaffaqiyatli ro'yxatdan o'tdingiz!");
    },
    onError: (error) => {
      console.log("Xatolik:", error);
      alert("An error ocurred");
    },
  });
  return { mutate, isPending, isError, isSuccess };
};
