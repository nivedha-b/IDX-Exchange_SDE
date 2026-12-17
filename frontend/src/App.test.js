import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders application navigation", () => {
    render(<App />);

    expect(
        screen.getByRole("link", { name: /properties/i })
    ).toBeInTheDocument();

    expect(
        screen.getByRole("link", { name: /favorites/i })
    ).toBeInTheDocument();
});