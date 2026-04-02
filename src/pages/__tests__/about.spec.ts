import { expect, test } from "vitest";
import { page } from 'vitest/browser'
import render from "@/__tests__/render";
import AboutPage from "@/pages/about";

test("about page xtr = About", () => {
    render(AboutPage);
    var eleXtr = page.getByTestId("xtr").first().element();
    expect(eleXtr.innerHTML, "f").toBe("About");
});
