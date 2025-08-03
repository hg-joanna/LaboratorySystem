import Homepage from "./Homepage";
import { render, screen } from "@testing-library/react"
import { MemoryRouter, Routes, Route } from "react-router-dom";
import '@testing-library/jest-dom';
import userEvent from "@testing-library/user-event";


const user = userEvent.setup()

// set a user -- student 
beforeEach(() => {
  sessionStorage.setItem('currentUser', JSON.stringify({ role: 'student' }));
});

function wrapper({children}){
    return (
        <MemoryRouter initialEntries={['/']}>
            <Routes>
                <Route path="/" element={children} />
                <Route path="/reserve-step1" element={<div>Reserve a Seat</div>} />
                <Route path="/viewslots" element={<div>View Available Seats</div>} />
                <Route path="/searchusers" element={<div>Search Users</div>} />
                <Route path="/reservationlog" element={<div>My Reservations</div>} />
                <Route path="/account" element={<div>My Reservations</div>} />

            </Routes>
        </MemoryRouter>
    );
};

describe("Homepage Main Buttons", () => {
    it("Homepage's Reserve A Lab Slot Button leads to the correct page.", async () => {
        render(<Homepage />, { wrapper });

        await user.click(screen.getByText("Reserve A Lab Slot"));
        expect(await screen.findByText("Reserve a Seat")).toBeInTheDocument();
    });

    it("Homepage's Slot Availability Button leads to the correct page.", async () => {
        render(<Homepage />, { wrapper });

        await user.click(screen.getByText("Slot Availability"));
        expect(await screen.findByText("View Available Seats")).toBeInTheDocument();
    });

    it("Homepage's Search Users Button leads to the correct page.", async () => {
        render(<Homepage />, { wrapper });

        await user.click(screen.getByText("Search Users"));
        expect(await screen.findByText("Search Users")).toBeInTheDocument();
    });

    it("Homepage's Reservation Log Button leads to the correct page.", async () => {
        render(<Homepage />, { wrapper });

        await user.click(screen.getByText("Reservation Log"));
        expect(await screen.findByText("My Reservations")).toBeInTheDocument();
    });

});


describe("Logout", () => {
    it("Log outs of account correctly.", async () => {
        render(<Homepage />, { wrapper });

        await user.click(screen.getByText("Log Out"));
        expect(await sessionStorage.getItem("isLoggedIn")).toBeFalsy();
    });

});


// describe("Account Page", () => {
//     it("Homepage correctly navigates to user's account", async () => {
//         render(<Homepage />, { wrapper });

//         await user.click(screen.getByAltText("Account"));
//         //expect(await sessionStorage.getItem("isLoggedIn")).toBeFalsy();
//     });

// });