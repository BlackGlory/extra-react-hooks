import { describe, test, expect, vi } from 'vitest'
import { userEvent } from '@testing-library/user-event'
import { render, fireEvent, screen } from '@testing-library/react'
import { useNumberInput } from '@src/use-number-input.js'

describe('useNumberInput', () => {
  test('value', () => {
    const onChangeHandler = vi.fn()
    const value = 1

    render(<Tester value={value} onChange={onChangeHandler} />)

    const input = screen.getByRole<HTMLInputElement>('spinbutton')
    expect(input.value).toBe('1')
  })

  describe('lazy = false', () => {
    describe('onChange', () => {
      test('number', async () => {
        const onChangeHandler = vi.fn()
        const value = 1
        render(
          <Tester
            value={value}
            onChange={onChangeHandler}
            lazy={false}
          />
        )

        const input = screen.getByRole<HTMLInputElement>('spinbutton')
        await userEvent.type(input, '2')

        expect(input.value).toBe('1')
        expect(onChangeHandler).toHaveBeenCalledExactlyOnceWith(12, false)
      })

      test('not a number', async () => {
        const onChangeHandler = vi.fn()
        const value = 1
        render(
          <Tester
            value={value}
            onChange={onChangeHandler}
            lazy={false}
          />
        )

        const input = screen.getByRole<HTMLInputElement>('spinbutton')
        await userEvent.click(input)
        await userEvent.keyboard('[Backspace]')

        expect(input.value).toBe('1')
        expect(onChangeHandler).not.toHaveBeenCalled()
      })
    })

    describe('onBlur', () => {
      test('number', async () => {
        const onChangeHandler = vi.fn()
        const value = 1
        render(
          <Tester
            value={value}
            onChange={onChangeHandler}
            lazy={false}
          />
        )

        const input = screen.getByRole<HTMLInputElement>('spinbutton')
        await userEvent.type(input, '2')
        fireEvent.blur(input)

        expect(input.value).toBe('1')
        expect(onChangeHandler).toHaveBeenCalledTimes(2)
        expect(onChangeHandler).nthCalledWith(1, 12, false)
        expect(onChangeHandler).nthCalledWith(2, 1, true)
      })

      test('not a number', async () => {
        const onChangeHandler = vi.fn()
        const value = 1
        render(
          <Tester
            value={value}
            onChange={onChangeHandler}
            lazy={false}
          />
        )

        const input = screen.getByRole<HTMLInputElement>('spinbutton')
        await userEvent.click(input)
        await userEvent.keyboard('[Backspace]')
        fireEvent.blur(input)

        expect(input.value).toBe('1')
        expect(onChangeHandler).toHaveBeenCalledExactlyOnceWith(1, true)
      })
    })
  })

  describe('lazy = true', () => {
    describe('onChange', () => {
      test('number', async () => {
        const onChangeHandler = vi.fn()
        const value = 1
        render(
          <Tester
            value={value}
            onChange={onChangeHandler}
            lazy={true}
          />
        )

        const input = screen.getByRole<HTMLInputElement>('spinbutton')
        await userEvent.type(input, '2')

        expect(input.value).toBe('12')
        expect(onChangeHandler).not.toHaveBeenCalled()
      })

      test('not a number', async () => {
        const onChangeHandler = vi.fn()
        const value = 1
        render(
          <Tester
            value={value}
            onChange={onChangeHandler}
            lazy={true}
          />
        )

        const input = screen.getByRole<HTMLInputElement>('spinbutton')
        await userEvent.click(input)
        await userEvent.keyboard('[Backspace]')

        expect(input.value).toBe('')
        expect(onChangeHandler).not.toHaveBeenCalled()
      })
    })

    describe('onBlur', () => {
      test('number', async () => {
        const onChangeHandler = vi.fn()
        const value = 1
        render(
          <Tester
            value={value}
            onChange={onChangeHandler}
            lazy={true}
          />
        )

        const input = screen.getByRole<HTMLInputElement>('spinbutton')
        await userEvent.type(input, '2')
        fireEvent.blur(input)

        expect(input.value).toBe('12')
        expect(onChangeHandler).toHaveBeenCalledExactlyOnceWith(12, true)
      })

      test('not a number', async () => {
        const onChangeHandler = vi.fn()
        const value = 1
        render(
          <Tester
            value={value}
            onChange={onChangeHandler}
            lazy={true}
          />
        )

        const input = screen.getByRole<HTMLInputElement>('spinbutton')
        await userEvent.click(input)
        await userEvent.keyboard('[Backspace]')
        fireEvent.blur(input)

        expect(input.value).toBe('1')
        expect(onChangeHandler).toHaveBeenCalledExactlyOnceWith(1, true)
      })
    })
  })
})

function Tester(props: {
  value: number
  lazy?: boolean

  onChange(value: number): void
}) {
  const { getInputProps } = useNumberInput(props)

  return <input {...getInputProps()} />
}
