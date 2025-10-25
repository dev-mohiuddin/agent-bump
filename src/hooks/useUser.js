// get user info from redux store
import { useSelector } from "react-redux";
export const useUser = () => {
  const user = useSelector((state) => state?.authUser?.user);

    if (!user) {
        return null
    }
  return user
};