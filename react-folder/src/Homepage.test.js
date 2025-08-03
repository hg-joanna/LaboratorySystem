import Homepage from "./Homepage";
import { render, screen } from "@testing-library/react"
import React from "react"
import { MemoryRouter, Routes, Route } from "react-router-dom";
import '@testing-library/jest-dom';



beforeEach(() => {
  sessionStorage.setItem('currentUser', JSON.stringify({ role: 'student' }));
});

function wrapper({children}){
    return (
        <MemoryRouter initialEntries={['/']}>
            <Routes>
                <Route path="/" element={children} />
            </Routes>
        </MemoryRouter>
    );
};

describe("Homepage", () => {
    it("Homepage main buttons show up correctly and lead to the correct pages.", () => {
        render(<Homepage />, { wrapper });

        expect (screen.getByText("Reserve A Lab Slot")).toBeInTheDocument();
    })
})