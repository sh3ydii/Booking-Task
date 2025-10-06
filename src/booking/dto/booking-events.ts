import { IsString } from "class-validator";

export class BookingDto{
    @IsString()
    event_id: number

    @IsString()
    user_id: string
}