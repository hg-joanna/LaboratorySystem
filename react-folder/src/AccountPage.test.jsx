import AccountPage from "./AccountPage";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import '@testing-library/jest-dom';

describe("Account editing", () => {
    beforeEach(() => {
        sessionStorage.clear();
        jest.clearAllMocks();
    });

    const renderAccountPage = () => {
    render(
      <BrowserRouter>
        <AccountPage />
      </BrowserRouter>
    );

    test('Enter edit mode', () => {
        renderAccountPage();
        fireEvent.click(screen.getByText(/Edit Profile/i));
        expect(screen.getByText("Edit Account Details")).toBeInTheDocument();
        expect(screen.getByText("Change Password")).toBeInTheDocument();
    }); 

    test('Account Page when in edit mode, shows error if email field is empty', () => {
        renderAccountPage();
        fireEvent.click(screen.getByText(/Edit Profile/i));
        fireEvent.change(screen.getByLabelText(/Email/i), {
            target: { value: "" },
        });
        fireEvent.click(screen.getByText(/Save Changes/i));
        expect(screen.getByText("You need to put in a new email address, otherwise click 'Cancel' if you decide not to change it.")).toBeInTheDocument();
    }); 

    test('Account Page when in edit mode, shows error if email field contents have incorrect email format', () => {
        renderAccountPage();
        fireEvent.click(screen.getByText(/Edit Profile/i));
        fireEvent.change(screen.getByLabelText(/Email/i), {
            target: { value: "marr-ph-.dlsu" },
        });
        fireEvent.click(screen.getByText(/Save Changes/i));
        expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
    }); 

    test('Account Page when in edit mode, have mismatching new and confirming passwords', () => {
        renderAccountPage();
        fireEvent.click(screen.getByText(/Edit Profile/i));
        fireEvent.change(screen.getByLabelText(/Current Password/i), {
            target: { value: "marr123!" },
        });
        fireEvent.change(screen.getByLabelText(/New Password/i), {
            target: { value: "raimund.0812" },
        });
        fireEvent.change(screen.getByLabelText(/Confirm New Password/i), {
            target: { value: "abc123" },
        });
        fireEvent.click(screen.getByText(/Change Password/i));
        expect(screen.getByText("Your new passwords do not match.")).toBeInTheDocument();
    }); 

    test('Account Page when in edit mode, when an incorrect password is being specified to confirm the current password of the user', () => {
        renderAccountPage();
        fireEvent.click(screen.getByText(/Edit Profile/i));
        fireEvent.change(screen.getByLabelText(/Current Password/i), {
            target: { value: "aaaaaaaaaaaaaaaaa" },
        });
        fireEvent.change(screen.getByLabelText(/New Password/i), {
            target: { value: "raimund.0812" },
        });
        fireEvent.change(screen.getByLabelText(/Confirm New Password/i), {
            target: { value: "raimund.0812" },
        });
        fireEvent.click(screen.getByText(/Change Password/i));
        expect(screen.getByText("The current password you've put in is incorrect.")).toBeInTheDocument();
    }); 

  };
})