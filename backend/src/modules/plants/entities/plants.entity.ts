import {Entity,  OneToMany, PrimaryGeneratedColumn} from "typeorm";
import {GendersEntity} from "./genders.entity.js";

@Entity({name: 'plants'})

export class PlantsEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @OneToMany(() => GendersEntity, (genders) => genders.plant)
    genders: GendersEntity[]

}
