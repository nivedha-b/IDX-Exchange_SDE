import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PropertyCard from "./PropertyCard";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
    ...jest.requireActual("react-router-dom"),
    useNavigate: () => mockNavigate
}));

const mockProperty = {
    L_ListingID: "12345",
    L_Photos: "[]",
    L_SystemPrice: 950000,
    L_Address: "123 Main St",
    L_City: "San Jose",
    L_State: "CA",
    L_Keyword2: 3,
    LM_Dec_3: 2,
    LM_Int2_3: 1800
};

beforeEach(() => {
    mockNavigate.mockClear();
});

test("renders property data", () => {
    render(
        <MemoryRouter>
            <PropertyCard
                property={mockProperty}
                isFavorite={jest.fn(() => false)}
                toggleFavorite={jest.fn()}
            />
        </MemoryRouter>
    );

    expect(
        screen.getByText("$950,000")
    ).toBeInTheDocument();

    expect(
        screen.getByText("123 Main St")
    ).toBeInTheDocument();

    expect(
        screen.getByText("San Jose, CA")
    ).toBeInTheDocument();

    expect(
        screen.getByText(/3 beds/)
    ).toBeInTheDocument();

    expect(
        screen.getByText(/2 baths/)
    ).toBeInTheDocument();

    expect(
        screen.getByText(/1800 sqft/)
    ).toBeInTheDocument();
});

test("navigates to property detail page when card is clicked", () => {
    render(
        <MemoryRouter>
            <PropertyCard
                property={mockProperty}
                isFavorite={jest.fn(() => false)}
                toggleFavorite={jest.fn()}
            />
        </MemoryRouter>
    );

    fireEvent.click(
        screen.getByText("123 Main St")
    );

    expect(mockNavigate).toHaveBeenCalledWith(
        "/property/12345"
    );
});

test("favorites property without navigating when heart is clicked", () => {
    const mockToggleFavorite = jest.fn();

    render(
        <MemoryRouter>
            <PropertyCard
                property={mockProperty}
                isFavorite={jest.fn(() => false)}
                toggleFavorite={mockToggleFavorite}
            />
        </MemoryRouter>
    );

    fireEvent.click(
        screen.getByRole("button", {
            name: "Add to favorites"
        })
    );

    expect(mockToggleFavorite).toHaveBeenCalledWith(
        mockProperty
    );

    expect(mockNavigate).not.toHaveBeenCalled();
});
