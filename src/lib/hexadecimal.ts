/** Reads bytes written as hexadecimal digits, two digits per byte ("2b2f97" -> [0x2b, 0x2f, 0x97]). */
export function fromHexadecimal(hexadecimal: string): Uint8Array {
  if (!/^(?:[0-9a-f]{2})*$/i.test(hexadecimal)) {
    throw new Error(`Not an even number of hexadecimal digits: "${hexadecimal}"`);
  }

  const bytes = new Uint8Array(hexadecimal.length / 2);
  for (let index = 0; index < bytes.length; index++) {
    bytes[index] = Number.parseInt(hexadecimal.slice(index * 2, index * 2 + 2), 16);
  }
  return bytes;
}

/** Writes bytes as hexadecimal pairs separated by spaces ([0x2b, 0x2f, 0x97] -> "2b 2f 97"). */
export function toHexadecimalPairs(bytes: ArrayLike<number>): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join(' ');
}
