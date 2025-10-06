import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { BookingDto } from 'src/booking/dto/booking-events';

@Injectable()
export class BookingService {
    constructor(private readonly prisma : PrismaService) {}

    async bookingEvent(dto: BookingDto) {
    try {
        const userBooking = await this.prisma.booking.findFirst({
        where: {
            userId: dto.user_id
        }
        })

        if (userBooking) {
            return {
                message: "ERROR! Пользователь уже забронировал место!"
            }
        }

        await this.prisma.booking.create({
        data: {
            eventId: Number(dto.event_id),
            userId: dto.user_id,
            createdAt: new Date()
        }
        });
        
        await this.prisma.event.update({
        where: { id: Number(dto.event_id) },
        data: {
            totalSeats: {
            decrement: 1,
            },
        },
        });
        
        return {
        message: "Вы успешно забронировали место!"
        }
    } catch(err) {
        console.log(err);
        throw new BadRequestException();
    }
    }

    async eventCreate(dto) {
        try {
            console.log(dto);
            const event = await this.prisma.event.create({
                data: {
                    name: dto.name,
                    totalSeats: dto.totalSeats
                }
            })
            return event;
        } catch(err) {
            console.log(err);
        }
    }
}
