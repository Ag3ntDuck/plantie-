import {type Catalog, catalog, type Category, CATEGORIES, TAGS, Tags, TAGS_CATEGORIES} from "./catalog";

const sleep = (time: number) => new Promise(resolve => setTimeout( resolve,time))


 export const makeRequest = async (method: string): Promise<Catalog[] | Category[] | Tags[]> => {
    await sleep(2000)

    switch (method) {
        case 'categories': return CATEGORIES;
        case 'catalog': return catalog
        case 'tags': return TAGS
        case 'tagsCategories': return TAGS_CATEGORIES
        default: return catalog
    }
}