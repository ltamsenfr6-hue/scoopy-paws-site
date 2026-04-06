export type PreferredDay = "monday" | "tuesday" | "wednesday" | "thursday";

export interface AddressResult {
  address: string;
  addressDisplay: string;
  lat: number;
  lng: number;
}

export interface BookingFormState {
  address: string;
  addressDisplay: string;
  dogs: number;
  startDate: string;
  preferredDay: PreferredDay | null;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  yardNotes: string;
  cardPlaceholder: true;
  agreed: boolean;
}

export interface ServiceRequest {
  type: "service-request";
  reason: "out-of-area" | "large-pack";
  name: string;
  email: string;
  address: string;
  phone: string;
  message: string;
}

export interface BookingPayload extends BookingFormState {
  type: "booking";
}

export interface BookingResponse {
  success: boolean;
  bookingId: string;
}
