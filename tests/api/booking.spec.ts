import { expect, test } from "@playwright/test";
import {
  BookingClient,
  type Booking,
  type BookingCreated,
} from "../../src/api/booking.client";

const bookingApiURL =
  process.env.BOOKING_API_BASE_URL ?? "https://restful-booker.herokuapp.com";

test("creates a booking and retrieves its details", async ({ playwright }) => {
  const request = await playwright.request.newContext();

  try {
    const client = new BookingClient(request, bookingApiURL);
    const booking: Booking = {
      firstname: "Playwright",
      lastname: `Test${Date.now()}`,
      totalprice: 250,
      depositpaid: true,
      bookingdates: {
        checkin: "2027-07-01",
        checkout: "2027-07-05",
      },
      additionalneeds: "Breakfast",
    };

    const createResponse = await client.createBooking(booking);
    expect(createResponse.status()).toBe(200);
    const created: BookingCreated = await createResponse.json();
    expect(created.bookingid).toEqual(expect.any(Number));
    expect(created.booking).toMatchObject({ ...booking });

    const getResponse = await client.getBooking(created.bookingid);
    expect(getResponse.status()).toBe(200);
    await expect(getResponse.json()).resolves.toMatchObject({ ...booking });
  } finally {
    await request.dispose();
  }
});
