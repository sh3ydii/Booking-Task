import { Body, Controller, Post } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingDto } from 'src/booking/dto/booking-events';
import { EventDto } from './dto/event.dto';

@Controller('booking')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post('reserve')
  async bookingEvent(@Body() dto: BookingDto) {
    return await this.bookingService.bookingEvent(dto);
  }

  @Post('event/create')
  async bookingCreate(@Body() dto: EventDto) {
    return await this.bookingService.eventCreate(dto);
  }
}
