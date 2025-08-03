import AdminCreateUser from "./AdminCreateUser";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import '@testing-library/jest-dom';

describe("Editing/Updating other accounts", () => {
    beforeEach(() => {
        sessionStorage.clear();
        jest.clearAllMocks();
    });

    const renderAdminCreateAccountPage = () => {
    render(
      <BrowserRouter>
        <AdminCreateUser />
      </BrowserRouter>
    );

    test('Student role warning', () => {
        renderAdminCreateAccountPage();
        fireEvent.click(screen.getByLabelText(/student/i));
        expect(screen.getByText("Create a student account only if you recevied a valid and verified report or case that a certain user (student) failed to create an account on the Sign-Up/Registration page.")).toBeInTheDocument();
    }); 

    test('Create new account with email that is already used by another account', () => {
        renderAdminCreateAccountPage();
        fireEvent.click(screen.getByText(/Create new account/i));
        fireEvent.change(screen.getByLabelText(/Name/i), {
            target: { value: "Marr" },
        });
        fireEvent.change(screen.getByLabelText(/Bio/i), {
            target: { value: "Welp" },
        });
        fireEvent.change(screen.getByLabelText(/Email/i), {
            target: { value: "marr@dlsu.edu.ph" },
        });
        fireEvent.change(screen.getByLabelText(/ID Number/i), {
            target: { value: "12336789" },
        });
        fireEvent.change(screen.getByLabelText(/Birthday/i), {
            target: { value: "2000-08-03" },
        });
        fireEvent.change(screen.getByLabelText(/Pronouns/i), {
            target: { value: "he/him" },
        });
        fireEvent.change(screen.getByLabelText(/Password/i), {
            target: { value: "dlsu1911" },
        });
        fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
            target: { value: "dlsu1911" },
        });
        fireEvent.click(screen.getByText(/Save Changes/i));
        expect(screen.getByText("Email already registered.")).toBeInTheDocument();
    }); 

    test('Create new account with an ID that is already used by another account', () => {
        renderAdminCreateAccountPage();
        fireEvent.click(screen.getByText(/Create new account/i));
        fireEvent.change(screen.getByLabelText(/Name/i), {
            target: { value: "Marr" },
        });
        fireEvent.change(screen.getByLabelText(/Bio/i), {
            target: { value: "Welp" },
        });
        fireEvent.change(screen.getByLabelText(/Email/i), {
            target: { value: "marr2004@dlsu.edu.ph" },
        });
        fireEvent.change(screen.getByLabelText(/ID Number/i), {
            target: { value: "12336789" },
        });
        fireEvent.change(screen.getByLabelText(/Birthday/i), {
            target: { value: "2000-08-03" },
        });
        fireEvent.change(screen.getByLabelText(/Pronouns/i), {
            target: { value: "he/him" },
        });
        fireEvent.change(screen.getByLabelText(/Password/i), {
            target: { value: "dlsu1911" },
        });
        fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
            target: { value: "dlsu1911" },
        });
        fireEvent.click(screen.getByText(/Save Changes/i));
        expect(screen.getByText("ID number already registered.")).toBeInTheDocument();
    }); 
  };
});