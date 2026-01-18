import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DepartmentModule } from './department/department.module';
import { PrismaModule } from './prisma/prisma.module';
import { TeamModule } from './team/team.module';

@Module({
  imports: [DepartmentModule, PrismaModule, TeamModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
