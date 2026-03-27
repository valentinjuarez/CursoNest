import { Body, Injectable, NotFoundException, Post } from '@nestjs/common';
import {v4 as uuid} from 'uuid';
import { Car } from './interfaces/car.interface';
import { CreateCarDto, UpdateCarDto } from './dto';


@Injectable()
export class CarsService {
   private cars: Car[] = [
        { id: uuid(), brand: 'Toyota', model: 'Camry'},
        { id: uuid(), brand: 'Honda', model: 'Accord'},
        { id: uuid(), brand: 'Ford', model: 'Mustang'}
    ];

    findAll() {
        return this.cars;
    }
    getCarById(id: string) {
        const car = this.cars.find(car => car.id === id);
        if (!car) {
            throw new NotFoundException(`Car with ID ${id} not found`);
        }
        return car;
    }


    addCar(createCarDto: CreateCarDto) {
        const newCar: Car = {
            id: uuid(),
            ...createCarDto
        };
        this.cars.push(newCar);
        return newCar;
    }
    
    updateCar(id: string, updateCarDto: UpdateCarDto) {
       // Find the car by ID
        }
    }
