import { CapitalizeFirstLetter, generatePlaceholderCard } from './Formatters'
import { mapOrder } from './sorts'

describe('Formatters & sorts utilities', () => {
  it.each([
    ['trello', 'Trello'],
    ['', ''],
    [undefined, '']
  ])('capitalizes %p to %p', (value, expected) => {
    expect(CapitalizeFirstLetter(value)).toBe(expected)
  })

  it('creates a placeholder card for an empty column', () => {
    const column = { _id: 'column-1', boardId: 'board-1' }

    expect(generatePlaceholderCard(column)).toEqual({
      _id: 'column-1-placeholder-card',
      boardId: 'board-1',
      columnId: 'column-1',
      FE_PlaceholderCard: true
    })
  })

  it('sorts items based on orderArray and key', () => {
    const items = [
      { id: 'c-3', title: 'Three' },
      { id: 'c-1', title: 'One' },
      { id: 'c-2', title: 'Two' }
    ]

    expect(mapOrder(items, ['c-1', 'c-2', 'c-3'], 'id')).toEqual([
      { id: 'c-1', title: 'One' },
      { id: 'c-2', title: 'Two' },
      { id: 'c-3', title: 'Three' }
    ])
    expect(mapOrder(null, [], 'id')).toEqual([])
  })
})
