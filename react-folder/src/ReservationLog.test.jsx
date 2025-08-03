import ReservationLog from './ReservationLog';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';

beforeEach(() => {
    global.fetch = jest.fn(() => 
        Promise.resolve({
            ok: true,
            json: () =>
                Promise.resolve([
                    {
                        reservationID: "RSV1752537600000",
                        studentID: "12306258",
                        labNo: "G404",
                        date: "2025-08-04",
                        timeSlot: "08:00 AM - 08:30 AM",
                        selectedSeats: ["1", "2"]
                    }
                ])
        })
    );

    sessionStorage.setItem(
        "currentUser", JSON.stringify({ idNumber: "12306258", name : "Trem", role: "student"})
    );
});

describe(ReservationLog, () => {
    test("renders reservations list", async () => {
        render(
            <BrowserRouter>
                <ReservationLog />
            </BrowserRouter>
        );

        await waitFor(() => {
            expect(screen.getByText("G404")).toBeInTheDocument();
        });
    });
});
