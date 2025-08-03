import Login from "./Login";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import '@testing-library/jest-dom';

describe("Login Component", () => {
  beforeEach(() => {
    // Clears  before each test
    jest.clearAllMocks();
    localStorage.clear();
    sessionStorage.clear();
  });

  const renderLogin = () => {
    render( // Render login in simulation
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );
  };

  test("Login input fields and button present", () => { // Checks if input and buttons show up
    renderLogin();

    expect(screen.getByPlaceholderText("Enter Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Log In/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Remember Me/i)).toBeInTheDocument();
  });

  test("Login Checks and unchecks remember me box", () => {
    renderLogin();

    const checkbox = screen.getByLabelText(/Remember Me/i);
    expect(checkbox.checked).toBe(false);

    fireEvent.click(checkbox); // Check the remember me box
    expect(checkbox.checked).toBe(true);

    fireEvent.click(checkbox); // Uncheck the remember me box
    expect(checkbox.checked).toBe(false);
  });

  test("Login displays error if login fails", async () => {
    renderLogin();

    // Mock fetch for failed login
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        json: () => Promise.resolve({ message: "Incorrect email or password" }),
      })
    );

    fireEvent.change(screen.getByPlaceholderText("Enter Email"), {
      target: { value: "jane@dlsu.edu.ph" },
    });
    fireEvent.change(screen.getByPlaceholderText("Enter Password"), {
      target: { value: "wrongpasswordEntered" },
    });

    fireEvent.click(screen.getByRole("button", { name: /Log In/i }));

    await waitFor(() => { 
      expect(
        screen.getByText(/Incorrect email or password/i)
      ).toBeInTheDocument();
    });
  });

});
