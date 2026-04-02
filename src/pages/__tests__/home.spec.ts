import { expect, test } from "vitest";
import { page } from 'vitest/browser'
import render from "@/__tests__/render";
import HomePage from "@/pages/home";

test("home page xtr = Home", () => {
    render(HomePage);
    var eleXtr = page.getByTestId("xtr").first().element();
    expect(eleXtr.innerHTML, "f").toBe("Home");
});
