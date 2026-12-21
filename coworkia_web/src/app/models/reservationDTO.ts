import { User } from '../models/user';

export interface ReservationDTO {
  startingDate?: String;
  endingDate?: String;
  postId?: number;
  userId?: number;
}
