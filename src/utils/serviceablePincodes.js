// Pincodes we serve (Mumbai → Mira-Bhayandar). Source: [pin, locality] pairs.
const list = require('./serviceablePincodes.json');

const localities = new Map(list);

const assertServiceablePincode = (pin, field = 'pincode') => {
  const p = String(pin ?? '').trim();
  const message = /^\d{6}$/.test(p)
    ? `Sorry, our service is not available in pincode ${p} yet.`
    : 'Please enter a valid 6-digit pincode.';
  if (!localities.has(p)) {
    throw Object.assign(new Error(message), { statusCode: 422, code: 'VALIDATION_ERROR', errors: [{ field, message }] });
  }
  return p;
};

module.exports = { list, assertServiceablePincode };
