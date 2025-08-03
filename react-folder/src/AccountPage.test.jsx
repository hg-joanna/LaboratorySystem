import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter, MemoryRouter, Routes, Route } from 'react-router-dom';
import '@testing-library/jest-dom';
import AccountPage from './AccountPage';

// Mock useNavigate
const mockedNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockedNavigate,
  useParams: () => ({ uid: '12336789' }), // Mocking useParams to return a user ID
}));

// Mocking fetch API
global.fetch = jest.fn();

describe('AccountPage Component', () => {
    const mockUser = {
        user: {
            idNumber: '12336789',
            name: 'Marr Salcedo',
            role: 'student',
        }
    };

    beforeEach(() => {
        // Clear all mocks and session storage before each test
        jest.clearAllMocks();
        sessionStorage.clear();

        // Set up mock user in session storage
        window.sessionStorage.setItem('currentUser', JSON.stringify({ idNumber: '12336789', role: 'student' }));

        // Mock fetch calls
        global.fetch.mockImplementation((url) => {
            if (url.includes('/api/users/12336789')) {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve(mockUser),
                });
            }
            if (url.includes('/api/reservations/user/12336789')) {
                // The component tries to fetch reservations, so we mock an empty response
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve([]),
                });
            }
            if (url.includes('/api/users/logout')) {
                return Promise.resolve({ ok: true });
            }
            return Promise.resolve({ ok: false, statusText: 'Not Found' });
        });
    });

    // Helper function to render the component
    const renderAccountPage = () => {
        render(
            <MemoryRouter initialEntries={['/account/12336789']}>
                <Routes>
                    <Route path="/account/:uid" element={<AccountPage />} />
                </Routes>
            </MemoryRouter>
        );
    };

    test('renders user data correctly on initial load', async () => {
        renderAccountPage();
        // Wait for the component to finish loading data
        expect(await screen.findByText('Marr Salcedo')).toBeInTheDocument();
        expect(screen.getByText('Student')).toBeInTheDocument();
        // Check that fields not in the mock data are handled gracefully
        expect(screen.getByText(/No biography specified/i)).toBeInTheDocument();
    });

    test('enters edit mode when "Edit Profile" is clicked', async () => {
        renderAccountPage();
        const editButton = await screen.findByRole('button', { name: /Edit Profile/i });
        fireEvent.click(editButton);

        expect(await screen.findByText('Edit Account Details')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Change Password/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Save Changes/i })).toBeInTheDocument();
    });

    describe('In Edit Mode', () => {
        beforeEach(async () => {
            renderAccountPage();
            const editButton = await screen.findByRole('button', { name: /Edit Profile/i });
            fireEvent.click(editButton);
            await screen.findByText('Edit Account Details'); // Ensure edit mode is active
        });

        test('shows an error if the email field is empty on save', async () => {
            fireEvent.change(screen.getByLabelText('Email'), {
                target: { value: '' },
            });
            fireEvent.click(screen.getByText('Save Changes'));

            expect(await screen.findByText("You need to put in a new email address, otherwise click 'Cancel' if you decide not to change it.")).toBeInTheDocument();
        });

        test('shows an error for an invalid email format', async () => {
            fireEvent.change(screen.getByLabelText('Email'), {
                target: { value: 'invalid-email' },
            });
            fireEvent.click(screen.getByText('Save Changes'));

            expect(await screen.findByText('Please enter a valid email address.')).toBeInTheDocument();
        });
    });
});
