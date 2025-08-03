import Signup from "./Signup";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import '@testing-library/jest-dom';

// Mock useNavigate from react-router-dom
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("Signup Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    sessionStorage.clear();
  });


  const renderSignup = () => {
    render(
      <BrowserRouter>
        <Signup />
      </BrowserRouter>
    );
  };

  test("Signup input fields and button present", () => {// Checks if input and buttons show up
    renderSignup();

    expect(screen.getByPlaceholderText("Enter Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter ID Number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter Password")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Confirm Password")).toBeInTheDocument();
    expect(screen.getByText("I am a")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Sign Up/i })).toBeInTheDocument();
  });

  test("Signup shows error if role is not selected", async () => {
    renderSignup();

    fireEvent.change(screen.getByPlaceholderText("Enter Email"), { target: { value: "newUser@dlsu.edu.ph" } });
    fireEvent.change(screen.getByPlaceholderText("Enter ID Number"), { target: { value: "12345678" } });
    fireEvent.change(screen.getByPlaceholderText("Enter Password"), { target: { value: "newTestPassword1!" } });
    fireEvent.change(screen.getByPlaceholderText("Confirm Password"), { target: { value: "newTestPassword1!" } });

    fireEvent.click(screen.getByRole("button", { name: /Sign Up/i }));

    expect(await screen.findByText("Please select your role.")).toBeInTheDocument();
  });

  test("Signup shows error when ID number is not 8 digits", async () => {
    renderSignup();
    
    fireEvent.change(screen.getByPlaceholderText("Enter Email"), { target: { value: "newUser@dlsu.edu.ph" } });
    fireEvent.change(screen.getByPlaceholderText("Enter ID Number"), { target: { value: "123" } });
    fireEvent.change(screen.getByPlaceholderText("Enter Password"), { target: { value: "newTestPassword1!" } });
    fireEvent.change(screen.getByPlaceholderText("Confirm Password"), { target: { value: "newTestPassword1!" } });
    
    fireEvent.click(screen.getByLabelText("Student"));
    fireEvent.click(screen.getByRole("button", { name: /Sign Up/i }));
    
    expect(await screen.findByText("ID Number must be exactly 8 digits.")).toBeInTheDocument();
});


});