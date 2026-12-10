import { describe, expect, it } from 'vitest';
import { fromHexadecimal, toHexadecimalPairs } from './hexadecimal';

describe('fromHexadecimal', () => {
  it('reads two digits per byte, in upper or lower case', () => {
    expect(Array.from(fromHexadecimal('53525645Ff00'))).toEqual([0x53, 0x52, 0x56, 0x45, 0xff, 0x00]);
  });

  it('refuses an odd number of digits or a character that is not hexadecimal', () => {
    expect(() => fromHexadecimal('535')).toThrow();
    expect(() => fromHexadecimal('5g')).toThrow();
  });
});

describe('toHexadecimalPairs', () => {
  it('writes two digits per byte, separated by spaces', () => {
    expect(toHexadecimalPairs([0x53, 0x52, 0x56, 0x45, 0x02, 0x0a, 0xff])).toBe('53 52 56 45 02 0a ff');
  });

  it('writes nothing for no byte', () => {
    expect(toHexadecimalPairs([])).toBe('');
  });

  it('reads back what fromHexadecimal read', () => {
    expect(toHexadecimalPairs(fromHexadecimal('5352564502'))).toBe('53 52 56 45 02');
  });
});
