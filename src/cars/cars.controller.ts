import { Controller, Get, Param, ParseUUIDPipe, Post, Body, UsePipes, ValidationPipe, Patch } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';


@Controller('cars')
export class CarsController { 
    constructor(
        private readonly carsService: CarsService) {}
    
    @Get()
    getAllCars() {
        return this.carsService.findAll();
    }
    @Get(':id')
    getCarById(@Param('id', ParseUUIDPipe) id: string) {
        return this.carsService.getCarById(id);
    }

    @Post()
    addCar(@Body() createCarDto: CreateCarDto) {
        return this.carsService.addCar(createCarDto);
    }

    @Patch(':id')
    updateCar(@Param('id', ParseUUIDPipe) id: string, @Body() updateCarDto: UpdateCarDto) {
        return this.carsService.updateCar(id, updateCarDto);
    }

} 