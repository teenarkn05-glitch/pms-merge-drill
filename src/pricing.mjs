export function quote(rules, nights) {
  const nightlySubtotal = rules.baseRateCents
  const nightlyDiscount = Math.round(
    (nightlySubtotal * (rules.loyaltyDiscountPercent ?? 0)) / 100
  )
  const taxablePerNight = nightlySubtotal - nightlyDiscount
  const nightlyTax = Math.ceil(
    (taxablePerNight * rules.taxPercent) / 100
  )

  return (taxablePerNight + nightlyTax) * nights
}