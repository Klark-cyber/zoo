import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
    public getHello(): string {
        return "WOW WOW"
    }

    public getName(): string {
        return "REKS"
    }
}
