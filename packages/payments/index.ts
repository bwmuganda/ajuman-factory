export async function initializePaystack() {
  // @ts-ignore
  const PaystackPop = (await import('@paystack/inline-js')).default

  return PaystackPop
}
