import SearchUsers from './SearchUsers';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';

beforeEach(() => {
    global.fetch = jest.fn(() =>
        Promise.resolve({
            ok: true,
            json: () => 
                Promise.resolve({ users: [
                    { idNumber: "12200001", name: "Meia", role: "student"},
                    { idNumber: "12200002", name: "Marr", role: "student"},
                    { idNumber: "12200003", name: "Joanna", role: "student"}
                ]
            })
        })
    );

    sessionStorage.setItem(
        "currentUser", JSON.stringify({ idNumber: "12306258", name : "Trem", role: "student"})
    );
});

describe(SearchUsers, () => {
    test("render user table", async () => {
        render(
            <BrowserRouter>
                <SearchUsers />
            </BrowserRouter>
        );

        expect(screen.getByPlaceholderText(/type in the user/i)).toBeInTheDocument();

        await waitFor(() => {
            expect(screen.queryByText("Meia")).toBeInTheDocument();
            expect(screen.queryByText("Marr")).toBeInTheDocument();
            expect(screen.queryByText("Joanna")).toBeInTheDocument();
        });

        fireEvent.change(screen.getAllByPlaceholderText(/type in the user/i)[0], 
        { target: { value: "Meia" } }
        );

        await waitFor(() => {
            expect(screen.queryByText("Meia")).toBeInTheDocument();
            expect(screen.queryByText("Marr")).not.toBeInTheDocument();
            expect(screen.queryByText("Joanna")).not.toBeInTheDocument();
        });
    });
});