import { Controller, Get } from '@nestjs/common';

@Controller('v1')
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: 'ok',
      version: 'v1',
    };
  }
}
