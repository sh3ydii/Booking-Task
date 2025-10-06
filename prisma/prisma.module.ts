import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // делает доступным во всём приложении
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
