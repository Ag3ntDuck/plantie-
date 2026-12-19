import {Injectable} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";
import {PlantsEntity} from "./entities/plants.entity.js";

@Injectable()
export class UsersRepository {
    constructor(
        @InjectRepository(PlantsEntity)
        private readonly repository: Repository<PlantsEntity>
    ) {}


}