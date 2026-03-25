import { Controller, Get } from '@nestjs/common';
import { CatService } from './cat.service';

// localhost:3000/cat/name => detail functioni ishga tushadi

@Controller('cat')
export class CatController {
     constructor(private readonly catService: CatService) {}

     @Get()
     public getHello():string {
        return this.catService.getHello()
     }

     @Get("name")
     public getName():string {
        return this.catService.getName();
     }
}
