import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import {GendersEntity} from "./genders.entity.js";

@Entity({name: 'tabs'})

export class TabsEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @ManyToOne(() => GendersEntity, (gender) => gender.tabs)
    @JoinColumn({ name: 'genderId' })
    gender: GendersEntity

    @Column()
    tabName: string

    @Column()
    title: string

    @Column()
    description: string

}

//   id:12313  tabName: Care  title: 'light' description: 'polivaem 1 rz'