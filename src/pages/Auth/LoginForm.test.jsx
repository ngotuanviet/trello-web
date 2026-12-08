import { configureStore } from '@reduxjs/toolkit'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import LoginForm from './LoginForm'
import { loginUserAPI } from '~/redux/user/userSlice'
import { FIELD_REQUIRED_MESSAGE, EMAIL_RULE_MESSAGE } from '~/utils/validators'

const mockNavigate = jest.fn()

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}))

jest.mock('react-toastify', () => ({
  toast: {
    promise: jest.fn((promise) => promise),
    error: jest.fn()
  }
}))

jest.mock('@react-oauth/google', () => ({
  GoogleLogin: () => <div data-testid="google-login-button">GoogleLogin</div>
}))

jest.mock('~/redux/user/userSlice', () => ({
  loginUserAPI: jest.fn(() => async () => ({ payload: { email: 'user@example.com' } })),
  loginWithGoogleAPI: jest.fn(() => async () => ({ payload: { email: 'guser@gmail.com' } }))
}))

const renderLoginForm = (initialEntry = '/login') => {
  const store = configureStore({
    reducer: {
      user: (state = { currentUser: null }) => state
    }
  })

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialEntry]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LoginForm />
      </MemoryRouter>
    </Provider>
  )
}

describe('LoginForm Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders login inputs, submit button, and Google Sign-In section', () => {
    renderLoginForm()

    expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/enter email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/enter password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^login$/i })).toBeInTheDocument()
    expect(screen.getByText(/^or$/i)).toBeInTheDocument()
  })

  it('shows verified email alert when query param verifiedEmail is present', () => {
    renderLoginForm('/login?verifiedEmail=test@example.com')

    expect(screen.getByText(/test@example\.com/i)).toBeInTheDocument()
    expect(screen.getByText(/has been verified/i)).toBeInTheDocument()
  })

  it('shows validation errors on empty submit and invalid email', async () => {
    const user = userEvent.setup()
    renderLoginForm()

    await user.click(screen.getByRole('button', { name: /^login$/i }))
    expect(await screen.findAllByText(FIELD_REQUIRED_MESSAGE)).toHaveLength(2)

    await user.type(screen.getByLabelText(/enter email/i), 'invalid-email')
    await user.click(screen.getByRole('button', { name: /^login$/i }))
    expect(await screen.findByText(EMAIL_RULE_MESSAGE)).toBeInTheDocument()
  })

  it('dispatches loginUserAPI and navigates home on valid submission', async () => {
    const user = userEvent.setup()
    renderLoginForm()

    await user.type(screen.getByLabelText(/enter email/i), 'user@example.com')
    await user.type(screen.getByLabelText(/enter password/i), 'Password123')
    await user.click(screen.getByRole('button', { name: /^login$/i }))

    await waitFor(() => {
      expect(loginUserAPI).toHaveBeenCalledWith({
        email: 'user@example.com',
        password: 'Password123'
      })
      expect(mockNavigate).toHaveBeenCalledWith('/')
    })
  })
})
