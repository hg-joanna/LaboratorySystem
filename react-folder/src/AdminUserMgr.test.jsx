import AdminUserMgr from "./AdminUserMgr";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import '@testing-library/jest-dom';

describe("Account editing", () => {
    beforeEach(() => {
        sessionStorage.clear();
        jest.clearAllMocks();
    });

    const renderAdminUserMgrPage = () => {
    render(
      <BrowserRouter>
        <AdminUserMgr />
      </BrowserRouter>
    );

    test('Display all students', () => {
        renderAdminUserMgrPage();
        fireEvent.change(screen.getByLabelText(/Type in the user or user role you want to search.../i), {
            target: { value: "student" },
        });
        expect(screen.getByText(/STUDENT/i)).toBeInTheDocument();
    }); 

    test('Display all lab technicians', () => {
        renderAdminUserMgrPage();
        fireEvent.change(screen.getByLabelText(/Type in the user or user role you want to search.../i), {
            target: { value: "labtech" },
        });
        expect(screen.getByText(/LABTECH/i)).toBeInTheDocument();
    });

    test('Display a certain user from the table', () => {
        renderAdminUserMgrPage();
        fireEvent.change(screen.getByLabelText(/Type in the user or user role you want to search.../i), {
            target: { value: "Salcedo" },
        });
        expect(screen.getByText(/Salcedo/i)).toBeInTheDocument();
    });

    test('Display a certain user from the table by specifying their ID number', () => {
        renderAdminUserMgrPage();
        fireEvent.change(screen.getByLabelText(/Type in the user or user role you want to search.../i), {
            target: { value: "12336789" },
        });
        expect(screen.getByText(/12336789/i)).toBeInTheDocument();
    });

    test('When inputting invalid queries, invalid roles, or a non-existent user', () => {
        renderAdminUserMgrPage();
        fireEvent.change(screen.getByLabelText(/Type in the user or user role you want to search.../i), {
            target: { value: "admin" },
        });
        expect(screen.getByText("No users found.")).toBeInTheDocument();
    });

  };
})