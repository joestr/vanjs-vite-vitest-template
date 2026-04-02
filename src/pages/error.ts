import van from "vanjs-core"
const {div, span} = van.tags

const ErrorPage = () => {
    return div(span({"data-testid":"xtr"}, "Error"));
}

export default ErrorPage;