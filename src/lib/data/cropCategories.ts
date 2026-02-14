// Crop category definitions for filtering and organization

export enum CropCategory {
    ALL = "all",
    CEREALS = "cereals",
    VEGETABLES = "vegetables",
    FRUITS = "fruits",
    PULSES = "pulses",
    SPICES = "spices",
    OILSEEDS = "oilseeds"
}

export const CATEGORY_LABELS: Record<CropCategory, string> = {
    [CropCategory.ALL]: "All Categories",
    [CropCategory.CEREALS]: "Cereals & Grains",
    [CropCategory.VEGETABLES]: "Vegetables",
    [CropCategory.FRUITS]: "Fruits",
    [CropCategory.PULSES]: "Pulses & Legumes",
    [CropCategory.SPICES]: "Spices",
    [CropCategory.OILSEEDS]: "Oilseeds"
};

// Mapping of crop names to categories
export const CROP_CATEGORY_MAP: Record<string, CropCategory> = {
    // Cereals & Grains
    "rice": CropCategory.CEREALS,
    "wheat": CropCategory.CEREALS,
    "maize": CropCategory.CEREALS,
    "bajra": CropCategory.CEREALS,
    "jowar": CropCategory.CEREALS,
    "ragi": CropCategory.CEREALS,
    "barley": CropCategory.CEREALS,

    // Vegetables
    "tomato": CropCategory.VEGETABLES,
    "onion": CropCategory.VEGETABLES,
    "potato": CropCategory.VEGETABLES,
    "cabbage": CropCategory.VEGETABLES,
    "cauliflower": CropCategory.VEGETABLES,
    "brinjal": CropCategory.VEGETABLES,
    "okra": CropCategory.VEGETABLES,
    "lady finger": CropCategory.VEGETABLES,
    "carrot": CropCategory.VEGETABLES,
    "capsicum": CropCategory.VEGETABLES,
    "beans": CropCategory.VEGETABLES,
    "peas": CropCategory.VEGETABLES,
    "cucumber": CropCategory.VEGETABLES,
    "bitter gourd": CropCategory.VEGETABLES,
    "bottle gourd": CropCategory.VEGETABLES,
    "ridge gourd": CropCategory.VEGETABLES,
    "pumpkin": CropCategory.VEGETABLES,
    "radish": CropCategory.VEGETABLES,
    "beetroot": CropCategory.VEGETABLES,
    "spinach": CropCategory.VEGETABLES,
    "coriander": CropCategory.VEGETABLES,
    "green chilli": CropCategory.VEGETABLES,

    // Fruits
    "mango": CropCategory.FRUITS,
    "banana": CropCategory.FRUITS,
    "apple": CropCategory.FRUITS,
    "grapes": CropCategory.FRUITS,
    "orange": CropCategory.FRUITS,
    "papaya": CropCategory.FRUITS,
    "guava": CropCategory.FRUITS,
    "pomegranate": CropCategory.FRUITS,
    "watermelon": CropCategory.FRUITS,
    "pineapple": CropCategory.FRUITS,
    "sapota": CropCategory.FRUITS,
    "custard apple": CropCategory.FRUITS,

    // Pulses & Legumes
    "arhar": CropCategory.PULSES,
    "tur": CropCategory.PULSES,
    "moong": CropCategory.PULSES,
    "urad": CropCategory.PULSES,
    "masoor": CropCategory.PULSES,
    "chana": CropCategory.PULSES,
    "gram": CropCategory.PULSES,
    "lentil": CropCategory.PULSES,

    // Spices
    "turmeric": CropCategory.SPICES,
    "red chilli": CropCategory.SPICES,
    "coriander seed": CropCategory.SPICES,
    "cumin": CropCategory.SPICES,
    "cardamom": CropCategory.SPICES,
    "black pepper": CropCategory.SPICES,
    "ginger": CropCategory.SPICES,
    "garlic": CropCategory.SPICES,

    // Oilseeds
    "groundnut": CropCategory.OILSEEDS,
    "soybean": CropCategory.OILSEEDS,
    "sunflower": CropCategory.OILSEEDS,
    "mustard": CropCategory.OILSEEDS,
    "sesame": CropCategory.OILSEEDS,
    "cotton seed": CropCategory.OILSEEDS
};

export const getCropCategory = (cropName: string): CropCategory => {
    const normalizedName = cropName.toLowerCase().trim();
    return CROP_CATEGORY_MAP[normalizedName] || CropCategory.ALL;
};

export const filterCropsByCategory = (crops: string[], category: CropCategory): string[] => {
    if (category === CropCategory.ALL) {
        return crops;
    }

    return crops.filter(crop => getCropCategory(crop) === category);
};
