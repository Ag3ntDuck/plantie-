import { Module } from '@nestjs/common';
import {TypeOrmModule} from "@nestjs/typeorm";
import {PlantsEntity} from "./entities/plants.entity.js";

@Module({
    imports: [TypeOrmModule.forFeature([PlantsEntity])]
})
export class PlantsModule {}
