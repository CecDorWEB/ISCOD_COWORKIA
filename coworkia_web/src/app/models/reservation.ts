import { Zone } from './zone';

export interface Reservation {
  id: number;
  reservationDay: string;
  internalUserId: number;
  siteId: number;
  zoneId: number;
  postId: number;
}
