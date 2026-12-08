const { test, expect } = require('@playwright/test')

test.describe('Authentication Flow', () => {
  test('renders login form, validates empty inputs, and navigates to register', async ({ page }) => {
    await page.goto('/login')

    await expect(page.getByRole('heading', { name: /login/i })).toBeVisible()
    await expect(page.getByLabel(/enter email/i)).toBeVisible()
    await expect(page.getByLabel(/enter password/i)).toBeVisible()
    await expect(page.getByText(/^or$/i)).toBeVisible()

    await page.getByRole('button', { name: /^login$/i }).click()
    await expect(page.getByText('This field is required.')).toHaveCount(2)

    await page.getByRole('link', { name: /create account!/i }).click()
    await expect(page).toHaveURL(/\/register/)
    await expect(page.getByRole('heading', { name: /register/i })).toBeVisible()
  })

  test('logs in with mocked API and redirects to boards page', async ({ page }) => {
    await page.route('**/socket.io/**', (route) => route.abort())

    await page.route('**/v1/users/login', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          _id: 'user-1',
          email: 'demo@example.com',
          username: 'demo',
          displayName: 'Demo User',
          role: 'client',
          authProvider: 'local',
          isActive: true
        })
      })
    })

    await page.route('**/v1/boards*', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          boards: [
            {
              _id: 'board-1',
              title: 'Playwright Sample Board',
              description: 'Board returned from mocked API',
              type: 'public'
            }
          ],
          totalBoards: 1
        })
      })
    })

    await page.route('**/v1/invitations*', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([])
      })
    })

    await page.goto('/login')
    await page.getByLabel(/enter email/i).fill('demo@example.com')
    await page.getByLabel(/enter password/i).fill('Password123')
    await page.getByRole('button', { name: /^login$/i }).click()

    await expect(page).toHaveURL(/\/boards/)
    await expect(page.getByText('Playwright Sample Board')).toBeVisible()
  })
})
