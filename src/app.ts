import { Router } from "vanjs-routing";
import HomePage from "@/pages/home"
import AboutPage from "@/pages/about"
import ErrorPage from "@/pages/error"

const App = () => {
  return Router({
    routes: [
      { path: "/", component: HomePage },
      { path: "/about", component: AboutPage },
      { path: "/error", component: ErrorPage }
    ]
  });
}

export default App;