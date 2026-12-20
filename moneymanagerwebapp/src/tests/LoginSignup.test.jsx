/* eslint-disable react/prop-types */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import toast from "react-hot-toast";

vi.mock("react-hot-toast", () => ({
  default: { error: vi.fn(), success: vi.fn() },
  Toaster: () => null,
}));
vi.mock("../util/axiosConfig.jsx", () => ({
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));
vi.mock("../util/uploadProfileImage.js", () => ({ default: vi.fn() }));

import axiosConfig from "../util/axiosConfig.jsx";
import { AppContext } from "../context/AppContext.jsx";
import Login from "../pages/Login.jsx";
import Signup from "../pages/Signup.jsx";

const renderLogin = (url) =>
  render(
    <AppContext.Provider value={{ setUser: vi.fn() }}>
      <MemoryRouter initialEntries={[url]}>
        <Routes>
          <Route path="/login" element={<Login />} />
        </Routes>
      </MemoryRouter>
    </AppContext.Provider>,
  );

const renderSignup = () =>
  render(
    <MemoryRouter initialEntries={["/signup"]}>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<div>Login page</div>} />
      </Routes>
    </MemoryRouter>,
  );

const fillSignup = async () => {
  await userEvent.type(screen.getByPlaceholderText("Jhon Doe"), "Aryan Deore");
  await userEvent.type(
    screen.getByPlaceholderText("name@example.com"),
    "aryan@example.com",
  );
  await userEvent.type(screen.getByPlaceholderText("*********"), "secret123");
  await userEvent.click(screen.getByRole("button", { name: "SIGN UP" }));
};

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  sessionStorage.clear();
});

describe("Login page after clicking the activation link", () => {
  it("shows a success message when activated=true", async () => {
    renderLogin("/login?activated=true");
    await waitFor(() =>
      expect(toast.success).toHaveBeenCalledWith(
        "Your account is activated. You can log in now.",
        expect.anything(),
      ),
    );
    expect(toast.error).not.toHaveBeenCalled();
  });

  it("shows an error message when activated=false", async () => {
    renderLogin("/login?activated=false");
    await waitFor(() =>
      expect(toast.error).toHaveBeenCalledWith(
        "This activation link is invalid or has expired.",
        expect.anything(),
      ),
    );
  });

  it("shows no activation message on a normal visit", () => {
    renderLogin("/login");
    expect(toast.success).not.toHaveBeenCalled();
    expect(toast.error).not.toHaveBeenCalled();
  });
});

describe("Signup page", () => {
  it("shows the server message when the email already exists", async () => {
    axiosConfig.post.mockRejectedValue({
      message: "Request failed with status code 409",
      response: {
        status: 409,
        data: {
          message: "An account with this email already exists. Please log in.",
        },
      },
    });
    renderSignup();
    await fillSignup();

    expect(
      await screen.findByText(
        "An account with this email already exists. Please log in.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/status code 409/)).not.toBeInTheDocument();
  });

  it("falls back to the generic message when the server sends none", async () => {
    axiosConfig.post.mockRejectedValue({ message: "Network Error" });
    renderSignup();
    await fillSignup();
    expect(await screen.findByText("Network Error")).toBeInTheDocument();
  });

  it("goes to the login page and asks the user to check their email after success", async () => {
    axiosConfig.post.mockResolvedValue({ status: 201, data: {} });
    renderSignup();
    await fillSignup();

    expect(await screen.findByText("Login page")).toBeInTheDocument();
    expect(toast.success).toHaveBeenCalledWith(
      "Account created! Check your email for the activation link.",
      expect.anything(),
    );
    expect(axiosConfig.post.mock.calls[0][1]).toMatchObject({
      email: "aryan@example.com",
      fullName: "Aryan Deore",
    });
  });
});
