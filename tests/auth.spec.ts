import { test, expect, Page } from '@playwright/test';

test.describe('Authentication', () => {
  const BASE_URL = 'http://localhost:5173'; // Assuming frontend runs on this port
  const BASE_URL_BACKEND = 'http://localhost:8080'; // Assuming backend runs on this port

  // Helper function to register a user via API
  async function registerUserViaApi(page: Page, userData: { name: string, email: string, password: string, phone: string, role?: string }) {
    const response = await page.request.post(`${BASE_URL_BACKEND}/api/user/`, {
      data: userData,
    });
    expect(response.ok(), `User registration API call failed for ${userData.email}: ${response.status()} ${await response.text()}`).toBeTruthy();
    console.log(`User ${userData.email} (role: ${userData.role || 'user'}) pre-registered via API.`);
    return response.json();
  }

  test('should allow a user to register via UI', async ({ page }) => {
        // Adjust if your registration path is different. Assuming /auth/register based on file structure
    // but the component might be routed to /register or /create-account.
    // For now, let's assume the frontend router maps '/register' to this component.
    await page.goto(`${BASE_URL}/auth/register`);

    // Fill out the registration form
    await page.getByPlaceholder('First').fill('PlaywrightFirst');
    await page.getByPlaceholder('Last').fill('PlaywrightLast');
    await page.getByPlaceholder('Email').fill(`playwrightuser_${Date.now()}@example.com`);
    await page.getByPlaceholder('Password').fill('Password123!');
    
    // Check the 'Agree to Terms' checkbox
    await page.locator('#agree').check();

    // Click the register button
    await page.getByRole('button', { name: 'Create Account' }).click();

    // Add assertions: e.g., check for redirection to login/dashboard, or a success message
    // For now, since the frontend doesn't make an API call yet,
    // we can't assert successful registration in the backend.
    // We can assert that the form submission doesn't immediately throw a client-side error
    // or that it attempts to log to console as per the current onSubmit.
    // A more robust test would mock the API call or wait for the actual API call to be implemented.

    // Example: Check if we are still on the same page (or redirected to login, if that's the behavior)
    // For now, let's just check that no obvious client-side error occurs immediately after click.
    // A better assertion would be to check for a specific success message or redirection once implemented.
    await expect(page.getByPlaceholder('First')).toBeVisible(); // Simple check to see if page is still responsive

    console.log('Registration form submitted. Current onSubmit in component only logs to console.');
    // TODO: Update assertions when frontend implements API call for registration.
  });

  test('should allow a standard user to login', async ({ page }) => {
    page.on('console', msg => {
      console.log(`BROWSER CONSOLE [${msg.type().toUpperCase()}]: ${msg.text()}`);
    });
    // Pre-register a standard user via API call
    const uniqueUserEmail = `playwright.user.${Date.now()}@example.com`;
    const uniquePhone = `+1${Date.now().toString().slice(-9)}${Math.random().toString(36).slice(2, 5)}`;
    await registerUserViaApi(page, {
      name: 'Playwright Standard User',
      email: uniqueUserEmail,
      password: 'Password123!',
      phone: uniquePhone,
      // role: 'user' // or omit, as 'user' is the default
    });


    // Navigate to Login page
    await page.goto(`${BASE_URL}/auth/login`);

    // Fill out the login form
    await page.getByPlaceholder('Email').fill(uniqueUserEmail);
    await page.getByPlaceholder('Password').fill('Password123!');

    // Click the login button
    const loginForm = page.getByTestId('login-form');
    await loginForm.evaluate(form => (form as HTMLFormElement).requestSubmit());

    // Assert that navigation to dashboard is successful
    await expect(page).toHaveURL(`${BASE_URL}/dashboard`, { timeout: 10000 }); // Increased timeout for navigation
    // You might also want to check for a specific element on the dashboard page
    // e.g., await expect(page.getByText('Welcome to your Dashboard')).toBeVisible();
  });

  test('should allow an admin user to login', async ({ page }) => {
    page.on('console', msg => {
      console.log(`BROWSER CONSOLE (Admin Test) [${msg.type().toUpperCase()}]: ${msg.text()}`);
    });

    // Pre-register an admin user via API call
    const uniqueAdminEmail = `playwright.admin.${Date.now()}@example.com`;
    const uniqueAdminPhone = `+1${Date.now().toString().slice(-9)}${Math.random().toString(36).slice(2, 5)}`;
    await registerUserViaApi(page, {
      name: 'Playwright Admin User',
      email: uniqueAdminEmail,
      password: 'Password123!',
      phone: uniqueAdminPhone,
      role: 'admin',
    });

    // Navigate to Login page
    await page.goto(`${BASE_URL}/auth/login`);

    // Fill out the login form
    await page.getByPlaceholder('Email').fill(uniqueAdminEmail);
    await page.getByPlaceholder('Password').fill('Password123!');

    // Click the login button
    const loginForm = page.getByTestId('login-form');
    await loginForm.evaluate(form => (form as HTMLFormElement).requestSubmit());

    // Assert that navigation to dashboard is successful
    await expect(page).toHaveURL(`${BASE_URL}/dashboard`, { timeout: 10000 });
    // Optionally, check for an admin-specific element on the dashboard page
    // e.g., await expect(page.getByText('Admin Panel Link')).toBeVisible();
    console.log(`Admin user ${uniqueAdminEmail} logged in successfully.`);
  });

// Add more authentication tests here (e.g., logout)
});
