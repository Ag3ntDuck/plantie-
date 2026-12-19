import {
    Column,
    Entity, Index,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn
} from "typeorm";
import { PlantsEntity} from "./plants.entity.js";


export type Tabs = {
    tabName: string
    tabContent: TabContent[]
}

export type TabContent = {
    title: string
    description: string
}


 enum GenderSelect {
    MALE,
    FEMALE
}

@Index(
    'uq_plant_variant_gender',
    ['plantId', 'genderSet'],
    { unique: true }
)

@Entity({name: 'plantsId'})


export class GendersEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string

    // @OneToMany(() => TabsEntity, (tabs) => tabs.gender)
    // tabs: TabsEntity[]
    @Column({type: 'json'})
    tabs: Tabs[]

    @ManyToOne(() => PlantsEntity, (plant) => plant.genders)
    @JoinColumn({ name: 'plantId' })
    plant: PlantsEntity

    @Column({type: "enum", enum: GenderSelect})
    genderSet: GenderSelect

    @Column({type: "varchar", length: 255})
    name: string

    @Column({type: 'varchar', length: 255 })
    latinName: string

    @Column({type: "integer", length: 64, array: true })
    tags: number[]

    @Column({type: "numeric", length: 64 })
    rating: number

    @Column({type: "jsonb", length: 255, array: true })
    images: string[]


}

