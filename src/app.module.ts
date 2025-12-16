import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminModule } from './admin/admin.module';


@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://main:main@cluster0main.ztxrgoz.mongodb.net/db_all'),
    AdminModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
