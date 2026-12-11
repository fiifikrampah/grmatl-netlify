// A small, uncompressed ZIP writer for the XML files in an Excel workbook.
function zip(files: { name: string; content: string }[]): Uint8Array {
  const encoder = new TextEncoder()
  const pieces: Uint8Array[] = []
  const directory: Uint8Array[] = []
  let offset = 0
  const crc = (data: Uint8Array) => {
    let value = 0xffffffff
    for (const byte of data) {
      value ^= byte
      for (let i = 0; i < 8; i++) value = (value >>> 1) ^ (0xedb88320 & -(value & 1))
    }
    return (value ^ 0xffffffff) >>> 0
  }
  for (const file of files) {
    const name = encoder.encode(file.name), data = encoder.encode(file.content), checksum = crc(data)
    const local = new Uint8Array(30 + name.length), l = new DataView(local.buffer)
    l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint32(14, checksum, true); l.setUint32(18, data.length, true); l.setUint32(22, data.length, true); l.setUint16(26, name.length, true); local.set(name, 30)
    const central = new Uint8Array(46 + name.length), c = new DataView(central.buffer)
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint32(16, checksum, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, offset, true); central.set(name, 46)
    pieces.push(local, data); directory.push(central); offset += local.length + data.length
  }
  const directorySize = directory.reduce((sum, part) => sum + part.length, 0)
  const end = new Uint8Array(22), e = new DataView(end.buffer)
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, directorySize, true); e.setUint32(16, offset, true)
  const all = [...pieces, ...directory, end], result = new Uint8Array(offset + directorySize + end.length)
  let position = 0
  for (const part of all) { result.set(part, position); position += part.length }
  return result
}

function xml(value: string) {
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function membershipWorkbook(rows: Record<string, unknown>[]) {
  const columns: [string, string][] = [
    ['Full Name', 'full_name'], ['Cell Phone', 'cell_phone'], ['Member ID', 'member_id'], ['Date of Birth', 'date_of_birth'],
    ['Hometown & Country', 'hometown_country'], ['Address', 'address'], ['Spouse Name', 'spouse_name'],
    ['Children Names', 'children_names'], ['Parents Names', 'parents_names'], ['Ministries', 'ministries'],
    ['Baptized', 'baptized'], ['Baptism Date', 'baptism_date'], ['Submitted At', 'created_at'],
  ]
  const cell = (value: unknown) => `<c t="inlineStr"><is><t xml:space="preserve">${xml(Array.isArray(value) ? value.join(', ') : String(value ?? ''))}</t></is></c>`
  const body = [columns.map(([title]) => title), ...rows.map(row => columns.map(([, key]) => row[key]))]
    .map((values, i) => `<row r="${i + 1}">${values.map(cell).join('')}</row>`).join('')
  const sheet = `<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="2" width="24" customWidth="1"/><col min="3" max="13" width="25" customWidth="1"/></cols><sheetData>${body}</sheetData><autoFilter ref="A1:M${rows.length + 1}"/></worksheet>`
  return zip([
    { name: '[Content_Types].xml', content: '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>' },
    { name: '_rels/.rels', content: '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
    { name: 'xl/workbook.xml', content: '<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Membership" sheetId="1" r:id="rId1"/></sheets></workbook>' },
    { name: 'xl/_rels/workbook.xml.rels', content: '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>' },
    { name: 'xl/worksheets/sheet1.xml', content: sheet },
  ])
}
