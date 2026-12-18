export interface ReservationSearch {
  startingDate?: Date;
  endingDate?: Date;
  siteId?: number;
  zoneId?: number;
  postId?: number | null;
}
