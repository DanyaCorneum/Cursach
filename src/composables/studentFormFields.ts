export const phonePattern = String.raw`(?:\+7|8) ?(?:[0-9]{3}|\([0-9]{3}\))[ \-]?[0-9]{3}[ \-]?[0-9]{2}[ \-]?[0-9]{2}`
export const postalIndexPattern = '[0-9]{6}'
export const studentSexOptions = ['Мужской', 'Женский']

export function sanitizePhoneInput(event: Event) {
	if ((event as InputEvent).isComposing) return

	const input = event.target as HTMLInputElement
	input.value = input.value.replace(/[^0-9+ ()-]/g, '').replace(/(?!^)\+/g, '')
}

export function sanitizePostalIndexInput(event: Event) {
	if ((event as InputEvent).isComposing) return

	const input = event.target as HTMLInputElement
	input.value = input.value.replace(/[^0-9]/g, '')
}

export function numericValue(value: string) {
	const cleaned = value.replace(/,/g, '.').replace(/[^0-9.]/g, '')
	const dot = cleaned.indexOf('.')
	return dot === -1 ? cleaned : cleaned.slice(0, dot + 1) + cleaned.slice(dot + 1).replace(/\./g, '')
}

export function sanitizeNumericInput(event: Event) {
	if ((event as InputEvent).isComposing) return

	const input = event.target as HTMLInputElement
	input.value = numericValue(input.value)
}

export function parsePositiveNumber(value: string) {
	const number = Number(value.replace(',', '.'))
	return Number.isFinite(number) && number > 0 ? number : undefined
}

export function positiveNumericValue(value: string) {
	return parsePositiveNumber(value) === undefined ? '' : value
}
