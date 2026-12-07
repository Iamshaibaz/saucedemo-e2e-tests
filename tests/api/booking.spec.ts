import { test, expect, newBooking, createToken } from '../../fixtures/apiFixtures';
import { parseJson } from '../../utils/parseJson';
import { type Booking } from '../../types/booking';

test('booking lifecycle: create, read, auth, delete, verify 404', async ({ request, booking }) => {
  const id = booking.bookingid;

  // 1. Create (done by the fixture via POST /booking)
  expect(booking.booking).toEqual(newBooking);

  // 2. Read
  const getRes = await request.get(`/booking/${id}`);
  expect(getRes.status()).toBe(200);
  const fetched = await parseJson<Booking>(getRes);
  expect(fetched).toEqual(newBooking);

  // 3. Auth token
  const token = await createToken(request);

  // 4. Delete with Cookie header
  const delRes = await request.delete(`/booking/${id}`, {
    headers: { Cookie: `token=${token}` },
  });
  expect(delRes.ok()).toBeTruthy(); // Restful Booker returns 201 here

  // 5. Confirm it's gone
  const afterRes = await request.get(`/booking/${id}`);
  expect(afterRes.status()).toBe(404);
});