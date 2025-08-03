import Reserve1 from "./Reserve1";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import '@testing-library/jest-dom';

describe("Reserve1 Component", () => {
  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();
  });

  const renderReserve1= () => {
    render(
      <BrowserRouter>
        <Reserve1 />
      </BrowserRouter>
    );
  };

  test("Reserve 1 shows error if no lab is selected", () => {
    renderReserve1();

    fireEvent.click(screen.getByText(/View Seats/i));

    expect(screen.getByText("Please select a lab.")).toBeInTheDocument();
  });

  test("Reserve 1 shows error if date is not within one week from today", () => {
    renderReserve1();

    fireEvent.click(screen.getByText("G404"));
    fireEvent.change(screen.getByLabelText(/SELECT DATE/i), {
      target: { value: "2025-09-04" }, // one month
    });
    fireEvent.change(screen.getByLabelText(/SELECT TIME SLOT/i), {
      target: { value: "10:00 AM - 10:30 AM" },
    });
    fireEvent.click(screen.getByText(/View Seats/i));

    expect(
      screen.getByText("Please select a date within 7 days from today.")
    ).toBeInTheDocument();
  });

});
