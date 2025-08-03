import Homepage from "./Homepage";
import { render, screen } from "@testing-library/react"
import { MemoryRouter, Routes, Route } from "react-router-dom";
import '@testing-library/jest-dom';
import userEvent from "@testing-library/user-event";


const user = userEvent.setup()

beforeEach(() => {
  sessionStorage.setItem('currentUser', JSON.stringify({ role: 'admin' }));
});

function wrapper({children}){
    return (
        <MemoryRouter initialEntries={['/']}>
            <Routes>
                <Route path="/" element={children} />
                <Route path="/admin/userMgr" element={<div>User Manager</div>} />
                <Route path="/admin/userMgr/create-account" element={<div>Create user account</div>} />
            </Routes>
        </MemoryRouter>
    );
};

describe("Homepage Main Buttons", () => {
    it("Homepage's User Manager button leads to the correct page.", async () => {
        render(<Homepage />, { wrapper });

        await user.click(screen.getByText("User Manager"));
        expect(await screen.findByText("User Manager")).toBeInTheDocument();
    });

    it("Homepage's Create account Button leads to the correct page.", async () => {
        render(<Homepage />, { wrapper });

        await user.click(screen.getByText("Create user account"));
        expect(await screen.findByText("Create new account")).toBeInTheDocument();
    });

});


describe("Logout", () => {
    it("Log outs of account correctly.", async () => {
        render(<Homepage />, { wrapper });

        await user.click(screen.getByText("Log Out"));
        expect(await sessionStorage.getItem("isLoggedIn")).toBeFalsy();
    });

});