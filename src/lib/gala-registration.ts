export const GALA_EVENT_SLUG = 'church-gala-2026'

export interface GalaRegistration {
  full_name: string
  bringing_guest: 'Yes' | 'No'
  children_count: number
  has_food_allergies: 'Yes' | 'No'
  food_allergy_details: string
  attendee_count: number
}

export function validateGalaRegistration(value: unknown):
  | { data: GalaRegistration; error?: never }
  | { data?: never; error: string } {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { error: 'Please complete the registration form.' }
  }

  const fields = value as Record<string, unknown>
  const fullName = typeof fields.full_name === 'string' ? fields.full_name.trim() : ''
  if (!fullName || fullName.length > 150) {
    return { error: 'Please enter your full name (up to 150 characters).' }
  }
  if (fields.bringing_guest !== 'Yes' && fields.bringing_guest !== 'No') {
    return { error: 'Please indicate whether you are bringing one guest.' }
  }
  const childrenValue = fields.children_count
  const childrenCount = typeof childrenValue === 'number'
    ? childrenValue
    : typeof childrenValue === 'string' && /^\d+$/.test(childrenValue.trim())
      ? Number(childrenValue.trim())
      : NaN
  const attendeeCount = (fields.bringing_guest === 'Yes' ? 2 : 1) + childrenCount
  if (childrenCount < 0 || !Number.isSafeInteger(childrenCount) || !Number.isSafeInteger(attendeeCount)) {
    return { error: 'Please enter the number of children ages 12 and under as a whole number, or 0 if none.' }
  }
  if (fields.has_food_allergies !== 'Yes' && fields.has_food_allergies !== 'No') {
    return { error: 'Please indicate whether you or anyone you’re bringing have any food allergies.' }
  }

  const details = typeof fields.food_allergy_details === 'string'
    ? fields.food_allergy_details.trim()
    : ''
  if (fields.has_food_allergies === 'Yes' && (!details || details.length > 2000)) {
    return { error: 'Please describe the food allergies (up to 2,000 characters).' }
  }

  return {
    data: {
      full_name: fullName,
      bringing_guest: fields.bringing_guest,
      children_count: childrenCount,
      has_food_allergies: fields.has_food_allergies,
      food_allergy_details: fields.has_food_allergies === 'Yes' ? details : '',
      attendee_count: attendeeCount,
    },
  }
}

export function getGalaAttendanceSummary(registrations: Record<string, unknown>[]) {
  return registrations.reduce<{ guestCount: number; childrenCount: number; attendeeCount: number; missingChildrenCount: number }>((summary, registration) => {
    const guestCount = registration.bringing_guest === 'Yes' ? 1 : 0
    const hasChildrenCount = typeof registration.children_count === 'number'
      && Number.isSafeInteger(registration.children_count) && registration.children_count >= 0
    const childrenCount = hasChildrenCount ? registration.children_count as number : 0
    summary.guestCount += guestCount
    summary.childrenCount += childrenCount
    summary.attendeeCount += 1 + guestCount + childrenCount
    if (!hasChildrenCount) summary.missingChildrenCount += 1
    return summary
  }, { guestCount: 0, childrenCount: 0, attendeeCount: 0, missingChildrenCount: 0 })
}
