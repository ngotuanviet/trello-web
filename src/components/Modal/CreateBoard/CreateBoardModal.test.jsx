import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import CreateBoardModal from './CreateBoardModal'
import { createNewBoardAPI, generateBoardWithAIAPI } from '~/apis'

const mockNavigate = jest.fn()

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}))

jest.mock('~/apis', () => ({
  createNewBoardAPI: jest.fn(),
  generateBoardWithAIAPI: jest.fn()
}))

const renderCreateBoardModal = (props = {}) => {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <CreateBoardModal isOpen={true} handleClose={jest.fn()} {...props} />
    </MemoryRouter>
  )
}

describe('CreateBoardModal Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('switches to Generate with AI tab and validates short prompt', async () => {
    const user = userEvent.setup()
    renderCreateBoardModal()

    await user.click(screen.getByRole('tab', { name: /generate with ai/i }))
    await user.type(
      screen.getByLabelText(/describe the project or workflow/i),
      'abc'
    )
    await user.click(screen.getByRole('button', { name: /generate board/i }))

    expect(await screen.findByText(/at least 5 characters/i)).toBeInTheDocument()
    expect(generateBoardWithAIAPI).not.toHaveBeenCalled()
  })

  it('fills suggestion chip and submits AI board generation', async () => {
    const user = userEvent.setup()
    const handleClose = jest.fn()
    generateBoardWithAIAPI.mockResolvedValueOnce({ _id: 'ai-board-123' })

    renderCreateBoardModal({ handleClose })

    await user.click(screen.getByRole('tab', { name: /generate with ai/i }))
    await user.click(screen.getByText('Plan a 2-week Sprint for a mobile app'))
    await user.click(screen.getByRole('button', { name: /generate board/i }))

    await waitFor(() => {
      expect(generateBoardWithAIAPI).toHaveBeenCalledWith({
        prompt: 'Plan a 2-week Sprint for a mobile app',
        type: 'private'
      })
      expect(handleClose).toHaveBeenCalled()
      expect(mockNavigate).toHaveBeenCalledWith('/boards/ai-board-123')
    })
  })
})
