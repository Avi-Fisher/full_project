import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateProductListDto } from './dto/create-products-list.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAll() : any{
    return this.userService.getAll()
  }

  @Post()
  async createMany(@Body() data: CreateProductListDto){
    
    return this.userService.createProduct(data.products)
  }
}
