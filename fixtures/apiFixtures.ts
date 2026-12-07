import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { type Booking, type CreateBookingResponse, type AuthResponse } from '../types/booking';
import { parseJson } from '../utils/parseJson';

export const newBooking: Booking = {
  firstname: 'Mohammed',
  lastname: 'Tester',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-01-01', checkout: '2027-01-05' },
  additionalneeds: 'Breakfast',
};

export async function createToken(request: APIRequestContext): Promise<string> {
  const res = await request.post('/auth', {
    data: { username: 'admin', password: 'password123' },
  });
  expect(res.ok()).toBeTruthy();
  const body = await parseJson<AuthResponse>(res);
  expect(body.token).toBeTruthy(); // wrong credentials return 200 with no token
  return body.token;
}

type ApiFixtures = {
  booking: CreateBookingResponse;
};

export const test = base.extend<ApiFixtures>({
  booking: async ({ request }, use) => {
    // SETUP: create the booking
    const res = await request.post('/booking', { data: newBooking });
    expect(res.ok()).toBeTruthy();
    const created = await parseJson<CreateBookingResponse>(res);

    await use(created); // ← test runs here

    // TEARDOWN: always runs, even if the test failed
    const token = await createToken(request);
    await request.delete(`/booking/${created.bookingid}`, {
      headers: { Cookie: `token=${token}` },
    });
    // No assertion here: if the test already deleted it, this returns 405, which is fine
  },
});

export { expect } from '@playwright/test';