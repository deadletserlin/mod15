import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
getHello() {
  return {
    message: 'Task Manager API is running',
    status: 'success',
  };
}
}
