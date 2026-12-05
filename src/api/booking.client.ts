import type { APIRequestContext } from "@playwright/test";

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds?: string;
}

export interface BookingCreated {
  bookingid: number;
  booking: Booking;
}

export class BookingClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseURL: string,
  ) {}

  async createBooking(booking: Booking) {
    return this.request.post(new URL("/booking", this.baseURL).toString(), {
      data: booking,
      headers: { Accept: "application/json" },
    });
  }

  async getBooking(bookingId: number) {
    return this.request.get(
      new URL(`/booking/${bookingId}`, this.baseURL).toString(),
      { headers: { Accept: "application/json" } },
    );
  }
}
