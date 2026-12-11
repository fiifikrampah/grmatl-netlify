export const MEMBERSHIP_SLUG = 'membership'

export const MINISTRIES = [
  'Men’s Ministry (Great Men)', 'Women’s Ministry (Virtuous Women)',
  'Young Adult Ministry (Eagles Generation)', 'Youth Ministry (Redemption In Motion)',
  'Children Ministry', 'Music Ministry (Redemption Voices)', 'Welfare Ministry',
  'Ushering Ministry', 'Outreach Ministry', 'Hospitality Ministry', 'Marriage Ministry',
  'Media Ministry', 'Prayer Ministry', 'Facilities and Services Ministry', 'Finance Ministry',
] as const

export function validateMembership(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { error: 'Please complete the form.' }
  const input = value as Record<string, unknown>
  const fields = ['full_name', 'cell_phone', 'date_of_birth', 'hometown_country', 'address', 'spouse_name', 'children_names', 'parents_names', 'baptized', 'baptism_date'] as const
  const data = Object.fromEntries(fields.map(key => [key, typeof input[key] === 'string' ? (input[key] as string).trim() : ''])) as Record<typeof fields[number], string>
  if (fields.some(key => data[key].length > 500)) return { error: 'Please shorten your answers and try again.' }
  if (!data.full_name || !data.cell_phone || !data.date_of_birth || !data.hometown_country || !data.address) return { error: 'Please complete all required contact information.' }
  if (data.cell_phone.replace(/\D/g, '').length < 7) return { error: 'Please enter a valid phone number.' }
  const validDate = (date: string) => /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date && date <= new Date().toISOString().slice(0, 10)
  if (!validDate(data.date_of_birth) || (data.baptism_date && !validDate(data.baptism_date))) return { error: 'Please enter valid dates that are not in the future.' }
  if (!['Yes', 'No'].includes(data.baptized)) return { error: 'Please answer the baptism question.' }
  if (!Array.isArray(input.ministries) || !input.ministries.length || input.ministries.some(item => typeof item !== 'string' || !(MINISTRIES as readonly string[]).includes(item))) return { error: 'Please select at least one ministry.' }
  return { data: { ...data, baptism_date: data.baptized === 'Yes' ? data.baptism_date : '', ministries: [...new Set(input.ministries as string[])] } }
}
