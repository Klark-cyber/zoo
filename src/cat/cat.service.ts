import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    public getHello(): string {
        return "Myeov"
    }

    public getName(): string {
        return "Tom"
    }
}
