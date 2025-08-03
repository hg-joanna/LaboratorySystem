import ViewSlots from "./ViewSlots";
import Homepage from "./Homepage";

import { render, screen } from "@testing-library/react"
import { MemoryRouter, Routes, Route } from "react-router-dom";
import '@testing-library/jest-dom';
import userEvent from "@testing-library/user-event";


const user = userEvent.setup()

// set a user -- student 
beforeEach(() => {
  sessionStorage.setItem("currentUser", JSON.stringify({ idNumber: "12241350", role: "student" }));
});

function wrapper(){
    return (
        // homepage -> viewslots (start from view slots in this case)
        <MemoryRouter initialEntries={["/homepage", "/viewslots"]} initialIndex={1}>
            <Routes>
                <Route path="/viewslots" element={<ViewSlots />} />
                <Route path="/homepage" element={<Homepage />} />
            </Routes>
        </MemoryRouter>
    );
};

describe("Buttons Working", () => {
    it("View Slot's Home button works correctly.", async () => {
        render(<ViewSlots />, { wrapper });

        await user.click(screen.getByText("Home"));
        expect(await screen.getByAltText("Homepage Smiski")).toBeInTheDocument();
    });

    it("View Slot's Return button works correctly.", async () => {
        render(<ViewSlots />, { wrapper });

        await user.click(screen.getByText("Return"));
        expect(await screen.getByAltText("Homepage Smiski")).toBeInTheDocument();
    });

});

describe("Seats", () => {
    it("View Slot's page has correctly rendered 40 seats.", async () => {
        render(<ViewSlots />, { wrapper });

        const seats = screen.getAllByTestId("seat");
        expect(seats).toHaveLength(40);
    });

});


