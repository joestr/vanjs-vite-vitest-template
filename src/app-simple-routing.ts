import van, { ChildDom, State } from "vanjs-core"
import HomePage from "@/pages/home"
import AboutPage from "@/pages/about"
import ErrorPage from "@/pages/error"

const { div } = van.tags

const App = () => {
  const page = van.state(new URL(location.href).pathname.slice(1));
  navigation.addEventListener("navigate", (event) => {
    if (!event.canIntercept) {
      return;
    }
    if (event.hashChange || event.downloadRequest !== null) {
      return;
    }
    
    const url = new URL(event.destination.url);
    event.intercept({
      async handler() {
        page.val = url.pathname.slice(1);
      },
    });
  });

  const childDom : State<ChildDom> = van.state(div());

  van.derive(() => {
    if (page.val == "") { childDom.val = HomePage; }
    else if (page.val == "about") { childDom.val = AboutPage; }
    else { childDom.val = ErrorPage; }
});

  return childDom.val;
}

export default App;