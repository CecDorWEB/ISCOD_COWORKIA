import { User } from '../models/user';

export interface ReservationDTO {
  startingDate?: string;
  endingDate?: string;
  postId?: number;
  userId?: number;
}
