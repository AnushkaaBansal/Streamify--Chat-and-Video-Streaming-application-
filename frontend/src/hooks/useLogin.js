import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../lib/api";

const useLogin = (onSuccessCallback) => {
  const queryClient = useQueryClient();
  const { mutate, isPending, error } = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      if (onSuccessCallback) onSuccessCallback(data);
    },
  });

  return { error, isPending, loginMutation: mutate };
};

export default useLogin;
