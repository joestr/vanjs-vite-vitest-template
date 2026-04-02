import van, { ChildDom } from "vanjs-core"

const render = (component: () => ChildDom) => {
    van.add(document.body, component());
}

export default render;