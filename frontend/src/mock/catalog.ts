export enum Seasons {
    SPRING = 0,
    SUMMER = 1,
    AUTUMN = 2,
    WINTER = 3,
    ALL_SEASON = 4
}

export enum Period {
    MONTH,
    YEAR,
    DECADE,
    DECADES,
    IMMORTAL
}

export enum PatternId {
    solid,
    spotted,
    dotted,
    mixed
}

export type Category = {
    id: number;
    parentId?: number[]
    title: string;

}

export type Tags = {
    id: number,
    description: string
    categoryId: number
}

export const TAGS_CATEGORIES: Category[] = [
    {
        id: 11,
        title: 'Watering'
    },
    {
        id: 12,
        title: 'Light'
    },
    {
        id: 13,
        title: 'Temperature'
    },
    {
        id: 14,
        title: 'Humidity'
    },
    {
        id: 16,
        title: 'Repotting'
    },
    {
        id: 17,
        title: 'Soil'
    },
    {
        id: 18,
        title: 'Fertilising'
    },
    {
        id: 21,
        title: 'Частота проблем'
    },
    {
        id: 22,
        title: 'Описание проблем'
    },
    {
        id: 23,
        title: 'Решение проблем'
    },
    {
        id: 31,
        title: 'Время жизни растения'
    },
    {
        id: 32,
        title: 'Сезон увядания растения'
    },
    {
        id: 33,
        title: 'Сезонность растения'
    },
    {
        id: 34,
        title: 'Время посадки растения'
    },
    {
        id: 41,
        title: 'Тип соцветия'
    },
    {
        id: 42,
        title: 'Цвет цветка'
    },
    {
        id: 43,
        title: 'Тип паттерна цветка'
    },
    {
        id: 44,
        title: 'Цвета паттерна цветка'
    },
    {
        id: 51,
        title: 'Цвет растения'
    },
    {
        id: 52,
        title: 'Тип паттерна растения'
    },
    {
        id: 53,
        title: 'Цвета паттерна растения'
    },
]

export const TAGS: Tags[] = [
    {id: 1, description: 'редко', categoryId: 11},
    {id: 2, description: 'часто', categoryId: 11},
    {id: 3, description: 'ежедневно', categoryId: 11},
    {id: 4, description: 'Тень и полутень', categoryId: 12},
    {id: 5, description: 'Рассеянный свет', categoryId: 12},
    {id: 6, description: 'Прямой солнечный свет ', categoryId: 12},
    {id: 7, description: 'Теплолюбивое', categoryId: 13},
    {id: 8, description: 'Холодостойкое', categoryId: 13},
    {id: 9, description: 'Умеренное', categoryId: 13},
    {id: 10, description: 'Поверхностный', categoryId: 14},
    {id: 11, description: 'Внутрипочвенный / подземный', categoryId: 14},
    {id: 12, description: 'Комбинированный', categoryId: 14},
    {id: 13, description: 'влаголюбивое', categoryId: 15},
    {id: 14, description: 'засухоустойчивое', categoryId: 15},
    {id: 15, description: 'умеренно влаголюбивое', categoryId: 15},
    {id: 16, description: 'водное', categoryId: 15},
    {id: 17, description: 'Перевалка', categoryId: 16},
    {id: 18, description: 'Замена верхнего слоя грунта', categoryId: 16},
    {id: 19, description: 'Пересадка с частичной заменой грунта', categoryId: 16},
    {id: 20, description: 'Пересадка с полной заменой грунта', categoryId: 16},
    {id: 21, description: 'Дерн', categoryId: 17},
    {id: 22, description: 'Листовая земля', categoryId: 17},
    {id: 23, description: 'перегной', categoryId: 17},
    {id: 24, description: 'Компост', categoryId: 17},
    {id: 25, description: 'Торф', categoryId: 17},
    {id: 26, description: 'Глинистая и песчаная', categoryId: 17},
    {id: 27, description: 'Суглинистая и супесчаная', categoryId: 17},
    {id: 28, description: 'Минеральные', categoryId: 18},
    {id: 29, description: 'Органические', categoryId: 18},
    {id: 30, description: 'Бактериальные', categoryId: 18},
    {id: 31, description: 'Твёрдые удобрения', categoryId: 18},
    {id: 32, description: 'Жидкие удобрения', categoryId: 18},
    {id: 33, description: 'проблемное растение', categoryId: 21},
    {id: 34, description: 'редко проблемы', categoryId: 21},
    {id: 35, description: 'Грибковые', categoryId: 22},
    {id: 36, description: 'Неинфекционные ', categoryId: 22},
    {id: 37, description: 'Вредители ', categoryId: 22},
    {id: 38, description: 'Легко лечится', categoryId: 23},
    {id: 39, description: 'Трудно лечится', categoryId: 23},
    {id: 40, description: 'Однолетние ', categoryId: 31},
    {id: 41, description: 'Двулетние  ', categoryId: 31},
    {id: 42, description: 'Многолетние  ', categoryId: 31},
    {id: 43, description: 'Вечнозеленое', categoryId: 32},
    {id: 44, description: 'зима', categoryId: 32},
    {id: 45, description: 'лето', categoryId: 32},
    {id: 46, description: 'осень', categoryId: 32},
    {id: 47, description: 'весна', categoryId: 32},
    {id: 48, description: 'зимнее', categoryId: 33},
    {id: 49, description: 'летнее', categoryId: 33},
    {id: 50, description: 'осеннее', categoryId: 33},
    {id: 51, description: 'весеннее', categoryId: 33},
    {id: 52, description: 'весна', categoryId: 34},
    {id: 53, description: 'лето', categoryId: 34},
    {id: 54, description: 'осень', categoryId: 34},
    {id: 55, description: 'зима', categoryId: 34},
    {id: 56, description: 'круглый год', categoryId: 34},
    {id: 57, description: 'Простое соцветие ', categoryId: 41},
    {id: 58, description: 'Сложное соцветие ', categoryId: 41},
    {id: 59, description: 'Зелёный ', categoryId: 42},
    {id: 60, description: 'Жёлтый', categoryId: 42},
    {id: 61, description: 'оранжевый  ', categoryId: 42},
    {id: 62, description: 'Красный', categoryId: 42},
    {id: 63, description: 'розовый', categoryId: 42},
    {id: 64, description: 'синий ', categoryId: 42},
    {id: 65, description: 'фиолетовый  ', categoryId: 42},
    {id: 66, description: 'Коричневый', categoryId: 42},
    {id: 67, description: 'Белый ', categoryId: 42},
    {id: 68, description: 'Спиральный ', categoryId: 43},
    {id: 69, description: 'Круговой  ', categoryId: 43},
    {id: 70, description: 'Полукруговой  ', categoryId: 43},
    {id: 71, description: 'Радиальные лучи или полосы ', categoryId: 43},
    {id: 72, description: 'Асимметричный ', categoryId: 43},
    {id: 73, description: 'пятнистый ', categoryId: 43},
    {id: 74, description: 'Концентрические кольца («глазки») ', categoryId: 43},
    {id: 75, description: 'Зелёный ', categoryId: 44},
    {id: 76, description: 'Жёлтый', categoryId: 44},
    {id: 77, description: 'оранжевый  ', categoryId: 44},
    {id: 78, description: 'Красный', categoryId: 44},
    {id: 79, description: 'розовый', categoryId: 44},
    {id: 80, description: 'синий ', categoryId: 44},
    {id: 81, description: 'фиолетовый  ', categoryId: 44},
    {id: 82, description: 'Коричневый', categoryId: 44},
    {id: 83, description: 'Белый ', categoryId: 44},
    {id: 84, description: 'Зелёный ', categoryId: 51},
    {id: 85, description: 'Жёлтый', categoryId: 51},
    {id: 86, description: 'оранжевый  ', categoryId: 51},
    {id: 87, description: 'Красный', categoryId: 51},
    {id: 88, description: 'розовый', categoryId: 51},
    {id: 89, description: 'синий ', categoryId: 51},
    {id: 90, description: 'фиолетовый  ', categoryId: 51},
    {id: 91, description: 'Коричневый', categoryId: 51},
    {id: 92, description: 'Белый ', categoryId: 51},
    {id: 93, description: 'Спиральный ', categoryId: 52},
    {id: 94, description: 'Круговой  ', categoryId: 52},
    {id: 95, description: 'Полукруговой  ', categoryId: 52},
    {id: 96, description: 'Радиальные лучи или полосы ', categoryId: 52},
    {id: 97, description: 'Асимметричный ', categoryId: 52},
    {id: 98, description: 'пятнистый ', categoryId: 52},
    {id: 99, description: 'Концентрические кольца («глазки») ', categoryId: 52},
    {id: 100, description: 'Зелёный ', categoryId: 53},
    {id: 101, description: 'Жёлтый', categoryId: 53},
    {id: 102, description: 'оранжевый  ', categoryId: 53},
    {id: 103, description: 'Красный', categoryId: 53},
    {id: 104, description: 'розовый', categoryId: 53},
    {id: 105, description: 'синий ', categoryId: 53},
    {id: 106, description: 'фиолетовый  ', categoryId: 53},
    {id: 107, description: 'Коричневый', categoryId: 53},
    {id: 108, description: 'Белый ', categoryId: 53},


]


export const CATEGORIES: Category[] = [
    {
        id: 1,
        title: 'Indoor'
    },
    {
        id: 2,
        title: 'Backdoor'
    },
    {
        id: 3,
        title: 'Watery'
    },

    {
        id: 11,
        parentId: [1, 2],
        title: 'cacti'
    },
    {
        id: 12,
        parentId: [1, 2],
        title: 'roses'
    },
    {
        id: 13,
        parentId: [2, 3],
        title: 'lilies'
    },
    {
        id: 14,
        parentId: [1, 2],
        title: 'muholovka'
    },
    {
        id: 15,
        parentId: [1],
        title: 'ficus'
    }
]

type PlantLifespan = {
    label: string
    period: Period,
    diesBySeason: boolean
    seasonToDie: Seasons | null
}

type FlowerColor = {
    label: string
    patternId: PatternId
    mainColor: string[]
    patternColor: string[]
}

type Flower = {
    label: string
    flowerColor: FlowerColor
}

type Color = {
    label: string
    patternId: PatternId
    mainColor: string[] | string
}

export type CareItem = {
    label: string
    description?: string
    problems?: string
    solving?: string
}

export type PlantCare = {
    label: string
    watering: CareItem
    light: CareItem
    humidity: CareItem
    soil: CareItem
    temperature: CareItem
    repotting: CareItem
    nutritious: CareItem
}

export enum GenderSelect {
    BOTH,
    MALE,
    FEMALE
}

export type PlantGenderData = {
    name: string
    latinName: string
    tags: number[]
    genderSet: GenderSelect,
    rating: number,
    images: File[],
    complexity: number,
    tabs: Tabs[]
}

type Pollination = {
    id: number
    label: string
    description: string
}


export type Gender<T> = {

    male: T
    female: T
}

export type Tabs = {
    tabName: string
    tabContent: TabContent[]
}

export type TabContent = {
    title: string
    description: string
}

export type Catalog = {
    id: number
    genders: Gender<PlantGenderData>

}


export const catalog: Catalog[] = [
    {
        id: 1,
        genders: {
            male: {
                name: 'фикус',
                latinName: 'латинское имя фикуса',
                tags: [1, 2, 3],
                genderSet: GenderSelect.MALE,
                rating: 4,
                images: [],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 1 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 1 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },
                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },
                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description: 'asd'
                            },
                            {
                                title: 'Сезон увядания растения',
                                description: 'asd'                            },
                            {
                                title: 'Сезонность растения ',
                                description: 'asd'                            },
                            {
                                title: 'Время посадки растения ',
                                description: 'asd'                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description: 'asd'
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description: 'asd'                       },
                            {
                                title: 'Цвета паттерна цветка',
                                description: 'asd'                  },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description: 'asd'                        },
                            {
                                title: 'Тип паттерна растения',
                                description: 'asd'
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description: 'asd'                        },
                        ]
                    }
                ],
            },
            female: {
                name: 'asdsad',
                latinName: '',
                tags: [],
                genderSet: GenderSelect.FEMALE,
                rating: 4,
                images: [],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 2 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 4 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },

                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },

                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description: 'sds'
                            },
                            {
                                title: 'Сезон увядания растения',
                                description: 'sdsd'
                            },
                            {
                                title: 'Сезонность растения ',
                                description: 'dsds'
                            },
                            {
                                title: 'Время посадки растения ',
                                description: 'dsds'
                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна цветка',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна растения',
                                description:  ''
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description:  ''
                            },
                        ]
                    }
                ],
            }
        }
    },
    {
        id: 2,
        genders: {
            male: {
                name: 'asdasda',
                latinName: '',
                tags: [],
                genderSet: GenderSelect.MALE,
                rating: 4,
                images: [],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 1 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 1 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },

                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },

                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description:  ''
                            },
                            {
                                title: 'Сезон увядания растения',
                                description: ''
                            },
                            {
                                title: 'Сезонность растения ',
                                description:  ''
                            },
                            {
                                title: 'Время посадки растения ',
                                description:  ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description:  ''
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description:  ''
                            },
                            {
                                title: 'Цвета паттерна цветка',
                                description:  ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description:  ''
                            },
                            {
                                title: 'Тип паттерна растения',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description:  ''
                            },
                        ]
                    }
                ],
            },
            female: {
                name: 'asdasdasd',
                latinName: '',
                tags: [],
                genderSet: GenderSelect.FEMALE,
                rating: 4,
                images: [],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 2 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 4 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },

                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },

                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description: ''
                            },
                            {
                                title: 'Сезон увядания растения',
                                description:  ''
                            },
                            {
                                title: 'Сезонность растения ',
                                description:  ''
                            },
                            {
                                title: 'Время посадки растения ',
                                description:  ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description:''
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна цветка',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна растения',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description: ''
                            },
                        ]
                    }
                ],
            }
        }
    },
    {
        id: 3,
        genders: {
            male: {
                name: '6543454',
                latinName: '',
                tags: [],
                genderSet: GenderSelect.MALE,
                rating: 4,
                images: [],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 1 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 1 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },

                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },

                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description: 'Period.IMMORTAL'
                            },
                            {
                                title: 'Сезон увядания растения',
                                description: 'Seasons.AUTUMN'
                            },
                            {
                                title: 'Сезонность растения ',
                                description: 'Seasons.SPRING'
                            },
                            {
                                title: 'Время посадки растения ',
                                description: 'Seasons.SPRING'
                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна цветка',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна растения',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description: ''
                            },
                        ]
                    }
                ],
            },
            female: {
                name: 'adasd',
                latinName: '',
                tags: [],
                genderSet: GenderSelect.FEMALE,
                rating: 4,
                images: [],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 2 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 4 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },

                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },

                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description: ''
                            },
                            {
                                title: 'Сезон увядания растения',
                                description: ''
                            },
                            {
                                title: 'Сезонность растения ',
                                description: ''
                            },
                            {
                                title: 'Время посадки растения ',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description: 'PatternId.dotted'
                            },
                            {
                                title: 'Цвета паттерна цветка',
                                description:''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна растения',
                                description: 'PatternId.dotted'
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description: ''
                            },
                        ]
                    }
                ],
            }
        }
    },
    {
        id: 4,
        genders: {
            male: {

                name: 'qweqwewqe',
                latinName: '',
                tags: [],
                genderSet: GenderSelect.MALE,
                rating: 4,
                images: [],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 1 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 1 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },

                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },

                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description: ''
                            },
                            {
                                title: 'Сезон увядания растения',
                                description: ''
                            },
                            {
                                title: 'Сезонность растения ',
                                description: ''
                            },
                            {
                                title: 'Время посадки растения ',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна цветка',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна растения',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description: ''
                            },
                        ]
                    }
                ],
            },
            female: {
                name: 'dfaasd',
                latinName: '',
                tags: [],
                genderSet: GenderSelect.FEMALE,
                rating: 4,
                images:[],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 2 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 4 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },

                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },

                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description: ''
                            },
                            {
                                title: 'Сезон увядания растения',
                                description: ''
                            },
                            {
                                title: 'Сезонность растения ',
                                description: ''
                            },
                            {
                                title: 'Время посадки растения ',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна цветка',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна растения',
                                description: 'PatternId.dotted'
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description: ''
                            },
                        ]
                    }
                ],
            }
        }
    },
    {
        id: 5,
        genders: {
            male: {
                name: 'aaaaaaa',
                latinName: '',
                tags: [],
                genderSet: GenderSelect.MALE,
                rating: 4,
                images: [],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 1 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 1 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },

                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },

                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description: 'Period.IMMORTAL'
                            },
                            {
                                title: 'Сезон увядания растения',
                                description: ''
                            },
                            {
                                title: 'Сезонность растения ',
                                description: 'Seasons.SPRING'
                            },
                            {
                                title: 'Время посадки растения ',
                                description: 'Seasons.SPRING'
                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description: 'PatternId.dotted'
                            },
                            {
                                title: 'Цвета паттерна цветка',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна растения',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description: ''
                            },
                        ]
                    }
                ],
            },
            female: {
                name: 'bvcx',
                latinName: '',
                tags: [],
                genderSet: GenderSelect.FEMALE,
                rating: 4,
                images: [],
                complexity: 3,
                tabs: [
                    {
                        tabName: 'Care',
                        tabContent: [
                            {
                                title: 'watering',
                                description: 'polivaem 2 rz'
                            },
                            {
                                title: 'light',
                                description: 'svetim 4 rz'
                            },
                            {
                                title: 'temperature',
                                description: 'teplo 1 rz'
                            },
                            {
                                title: 'humidity',
                                description: 'увлажняем 1 rz'
                            },
                            {
                                title: 'repotting',
                                description: 'peresachivaem 1 rz'
                            },
                            {
                                title: 'soil',
                                description: 'черноземим 1 rz'
                            },
                            {
                                title: 'Fertilising',
                                description: 'срем 1 rz'
                            }

                        ]
                    },

                    {
                        tabName: 'Common problems',
                        tabContent: [
                            {
                                title: 'Частота проблем',
                                description: 'дохуя'
                            },
                            {
                                title: 'Описание проблем',
                                description: 'adad'
                            },
                            {
                                title: 'Решение проблем',
                                description: 'asdsdsdsa...'
                            },
                        ]
                    },

                    {
                        tabName: 'Plant life characteristics',
                        tabContent: [
                            {
                                title: 'Время жизни растения',
                                description: 'Period.IMMORTAL'
                            },
                            {
                                title: 'Сезон увядания растения',
                                description: 'Seasons.AUTUMN'
                            },
                            {
                                title: 'Сезонность растения ',
                                description: 'Seasons.SPRING'
                            },
                            {
                                title: 'Время посадки растения ',
                                description: 'Seasons.SPRING'
                            },
                        ]
                    },
                    {
                        tabName: 'Plant flower characteristics',
                        tabContent: [
                            {
                                title: 'Тип соцветия',
                                description: ''
                            },
                            {
                                title: 'Цвет цветка',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна цветка',
                                description: 'PatternId.dotted'
                            },
                            {
                                title: 'Цвета паттерна цветка',
                                description: ''
                            },
                        ]
                    },
                    {
                        tabName: 'Plant color characteristics',
                        tabContent: [
                            {
                                title: 'Цвет растения',
                                description: ''
                            },
                            {
                                title: 'Тип паттерна растения',
                                description: ''
                            },
                            {
                                title: 'Цвета паттерна растения',
                                description:  ''
                            },
                        ]
                    }
                ],
            }
        }
    },
]




