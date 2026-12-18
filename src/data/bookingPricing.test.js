import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getBookingFare,
  pickupLocations,
  popularLocations,
} from './bookingPricing.js';

test('calculates the configured Haridwar-Auli fares for both vehicles', () => {
  const booking = {
    pickupLocation: 'Haridwar',
    dropLocation: 'Auli',
    tripType: 'One Way',
    vehicle: '1',
  };

  assert.equal(getBookingFare(booking), 9000);
  assert.equal(getBookingFare({ ...booking, vehicle: '2' }), 10000);
  assert.equal(
    getBookingFare({ ...booking, tripType: 'Round Trip', vehicle: '1' }),
    14000
  );
  assert.equal(
    getBookingFare({ ...booking, tripType: 'Round Trip', vehicle: '2' }),
    15000
  );
});

test('uses the same fare in reverse and rejects unknown routes', () => {
  assert.equal(
    getBookingFare({
      pickupLocation: 'Auli',
      dropLocation: 'Haridwar',
      tripType: 'One Way',
      vehicle: '1',
    }),
    9000
  );
  assert.equal(
    getBookingFare({
      pickupLocation: 'Haridwar',
      dropLocation: 'Haridwar',
      tripType: 'One Way',
      vehicle: '1',
    }),
    null
  );
});

test('offers Rishikesh as a pickup and has fares from it to every destination', () => {
  assert.ok(pickupLocations.includes('Rishikesh'));

  const destinations = popularLocations.filter(
    (location) => location !== 'Rishikesh'
  );

  for (const dropLocation of destinations) {
    for (const vehicle of ['1', '2']) {
      for (const tripType of ['One Way', 'Round Trip']) {
        assert.notEqual(
          getBookingFare({
            pickupLocation: 'Rishikesh',
            dropLocation,
            tripType,
            vehicle,
          }),
          null,
          `Missing ${tripType} fare from Rishikesh to ${dropLocation} for vehicle ${vehicle}`
        );
      }
    }
  }
});
