import { expect, test } from "vitest";
import { page } from 'vitest/browser'
import render from "@/__tests__/render";
import ErrorPage from "@/pages/error";

test("error page xtr = Error", () => {
    render(ErrorPage);
    var eleXtr = page.getByTestId("xtr").first().element();
    expect(eleXtr.innerHTML, "f").toBe("Error");
});
