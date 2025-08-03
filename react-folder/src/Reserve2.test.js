import Reserve1 from "./Reserve1";
import Reserve2 from "./Reserve2";
import Homepage from "./Homepage";

import { render, screen } from "@testing-library/react"
import { MemoryRouter, Routes, Route } from "react-router-dom";
import '@testing-library/jest-dom';
import userEvent from "@testing-library/user-event";


const user = userEvent.setup()

// set a user -- student 
beforeEach(() => {
    sessionStorage.setItem("currentUser", JSON.stringify({ idNumber: "12241350", role: "student" }));

    sessionStorage.setItem("pendingReservation", JSON.stringify({
        reservationID: "RSV1753988500035",
        studentID: "12241350",
        labNo: "G404",
        date: "2025-08-04",
        timeSlot: "08:00 AM - 08:30 AM",
        qty: 1,
        selectedSeats: ["5"] 
    }));
});

function wrapper(){
    return (
        <MemoryRouter initialEntries={["/reserve-step1", "/reserve-step2"]} initialIndex={1}>
            <Routes>
                <Route path="/reserve-step2" element={<Reserve2 />} />
                <Route path="/reserve-step1" element={<Reserve1 />} />
                <Route path="/homepage" element={<Homepage />} />
            </Routes>
        </MemoryRouter>
    );
};

describe("Buttons Working", () => {
    it("Reserve 2's Home button works correctly.", async () => {
        render(<Reserve2 />, { wrapper });

        await user.click(screen.getByText("Home"));
        expect(await screen.getByAltText("Homepage Smiski")).toBeInTheDocument();
    });

});

describe("Seats", () => {
    it("Reserve 2's page has correctly shown 40 seats.", async () => {
        
        render(<Reserve2 />, { wrapper });

        const seats = screen.getAllByTestId("seat");
        expect(seats).toHaveLength(40);
    });

});


describe("Reservation Details", () => {
    it("Reserve 2's page has correctly displayed lab details.", async () => {
        
        render(<Reserve2 />, { wrapper });

        expect(screen.getByText("G404")).toBeInTheDocument();
    });

    it("Reserve 2's page has correctly displayed date details.", async () => {
        
        render(<Reserve2 />, { wrapper });

        expect(screen.getByText("2025-08-04")).toBeInTheDocument();
    });

    it("Reserve 2's page has correctly displayed time slot details.", async () => {
        
        render(<Reserve2 />, { wrapper });

        expect(screen.getByText("08:00 AM - 08:30 AM")).toBeInTheDocument();
    });

    it("Reserve 2's page has correctly displayed qty details.", async () => {
        
        render(<Reserve2 />, { wrapper });

        expect(screen.getByText("1")).toBeInTheDocument();
    });
})