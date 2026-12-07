// Minimal typings for the vendored base58 codec
declare const base58: {
  encode(bytes: Uint8Array): string;
  decode(str: string): Uint8Array;
  decodeUnsafe(str: string): Uint8Array | undefined;
};
export default base58;
