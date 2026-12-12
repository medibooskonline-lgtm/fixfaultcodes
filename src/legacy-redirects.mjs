// Only these existing code URLs are retired. Keep this list exact: i5H is
// an Electrolux display variant, not a contiguous hexadecimal subcode.
const electroluxVariants = [
  'i51', 'i52', 'i53', 'i54', 'i55', 'i56', 'i57', 'i58', 'i59',
  'i5a', 'i5b', 'i5c', 'i5d', 'i5e', 'i5f', 'i5h',
];
export const retiredCodeTargets = Object.freeze({
  ...Object.fromEntries(electroluxVariants.map(code => [
    'electrolux-dishwasher-' + code, '/codes/electrolux-dishwasher-i50/',
  ])),
  'bosch-dishwasher-e21': '/brands/bosch/',
  'bosch-dishwasher-e6002': '/brands/bosch/',
});

export const legacyRedirects = new Map(
  ['', '/fr', '/ar', '/es'].flatMap(prefix =>
    Object.entries(retiredCodeTargets).flatMap(([slug, target]) => {
      const from = prefix + '/codes/' + slug;
      const to = prefix + target;
      return [[from + '/', to], [from, to]];
    }),
  ),
);
