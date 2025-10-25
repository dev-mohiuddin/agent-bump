import { useRoutes } from "react-router-dom";
import { routes } from "./routes/routes.jsx";
import { ThemeProvider } from "./components/theme/theme-provider.jsx";
import { useDispatch, useSelector } from "react-redux";
import  { fetchAllNotifications } from "./redux/slice/notification/notification-slice.js";
import { useEffect } from "react";
import usePusher from "./hooks/usePusher.js";

function App() {
  const { isAuthenticated, user } = useSelector((state) => state.authUser);
  const dispatch = useDispatch();
  usePusher();
  // console.log(user);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchAllNotifications());
    }
  }, [isAuthenticated]);

  return <ThemeProvider>{useRoutes(routes)}</ThemeProvider>;
}

export default App;
