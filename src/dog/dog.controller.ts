import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { DogService } from './dog.service';
import type { Request } from 'express';

@Controller('dog')
export class DogController {
         constructor(private readonly dogService: DogService) {}
    
         @Get()
         public getHello():string {
            return this.dogService.getHello()
         }
    
         @Get("name/:id/:catid") //http://localhost:3000/dog/name/123/456?name=reks&page=7
         public getName(@Req() request: Request ):string { //name ichiga requestdan kelayotgan datani qabul qilish uchun expresdan Requestni qabul qilamiz
            console.log("params:", request.params) //req orqali kelgan params @Param() params: any || @Param("id") id: string
            console.log("query:", request.query) //req orqali kelgan query @Query() query: any || @Query("id") id: string
            return this.dogService.getName();
         }

         @Post("edit") //http://localhost:3000/dog/name/123/456?name=reks&page=7
         public modifyDetail(@Body() body:any ):string { //name ichiga requestdan kelayotgan datani qabul qilish uchun expresdan Requestni qabul qilamiz
            console.log("body:", body) //req orqali kelgan query @Query() query: any || @Query("id") id: string
            return this.dogService.modifyDetail();
         }

}
