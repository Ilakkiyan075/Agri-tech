"""
Rice Disease Information Database
Contains detailed information about 10 rice diseases
"""

RICE_DISEASES = {
    "Bacterial Leaf Blight": {
        "scientific_name": "Xanthomonas oryzae pv. oryzae",
        "severity_indicators": {
            "low": "< 10% leaf area affected",
            "medium": "10-30% leaf area affected",
            "high": "> 30% leaf area affected"
        },
        "symptoms": [
            "Water-soaked lesions on leaf tips and margins",
            "Yellow to white lesions along leaf edges",
            "Wilting of leaves in severe cases",
            "Bacterial ooze visible in morning dew"
        ],
        "description": "Bacterial Leaf Blight is one of the most destructive diseases of rice, caused by Xanthomonas oryzae. It thrives in warm, humid conditions and can cause significant yield losses if not managed properly.",
        "fertilizer_recommendations": [
            "Reduce nitrogen application to avoid excessive vegetative growth",
            "Apply potassium-rich fertilizer (0-0-60) to strengthen plant resistance",
            "Use balanced NPK (10-10-10) at recommended rates",
            "Apply zinc sulfate if deficiency symptoms appear"
        ],
        "natural_treatments": [
            {
                "treatment_name": "Copper Sulfate Spray",
                "ingredients": ["Copper sulfate", "Water"],
                "instructions": "Mix 2g copper sulfate in 1 liter of water. Spray on affected plants early morning or late evening. Avoid spraying during hot sun.",
                "effectiveness_rating": 4,
                "application_frequency": "Every 7-10 days"
            },
            {
                "treatment_name": "Neem Oil Solution",
                "ingredients": ["Neem oil", "Water", "Liquid soap"],
                "instructions": "Mix 5ml neem oil and 2ml liquid soap in 1 liter water. Spray thoroughly on both sides of leaves.",
                "effectiveness_rating": 3,
                "application_frequency": "Every 5-7 days"
            }
        ],
        "commercial_products": [
            {
                "product_name": "Copper Oxychloride 50% WP",
                "brand": "Tata Rallis",
                "price_inr": 280,
                "volume_size": "500g",
                "effectiveness_rating": 5,
                "amazon_link": "#",
                "flipkart_link": "#",
                "bigbasket_link": "#"
            },
            {
                "product_name": "Streptocycline",
                "brand": "Dhanuka",
                "price_inr": 450,
                "volume_size": "100g",
                "effectiveness_rating": 5,
                "amazon_link": "#",
                "flipkart_link": "#",
                "bigbasket_link": "#"
            }
        ]
    },
    
    "Brown Spot": {
        "scientific_name": "Bipolaris oryzae",
        "severity_indicators": {
            "low": "< 5% leaf area with spots",
            "medium": "5-20% leaf area with spots",
            "high": "> 20% leaf area with spots"
        },
        "symptoms": [
            "Small circular to oval brown spots on leaves",
            "Spots with gray or whitish centers",
            "Spots may coalesce to form larger lesions",
            "Grain discoloration in severe cases"
        ],
        "description": "Brown Spot is a fungal disease caused by Bipolaris oryzae. It's often associated with nutrient deficiency and poor soil conditions.",
        "fertilizer_recommendations": [
            "Apply balanced NPK fertilizer (20-20-20)",
            "Supplement with potassium to improve disease resistance",
            "Apply organic matter to improve soil health",
            "Ensure adequate silicon availability"
        ],
        "natural_treatments": [
            {
                "treatment_name": "Baking Soda Spray",
                "ingredients": ["Baking soda", "Liquid soap", "Water"],
                "instructions": "Mix 1 tablespoon baking soda and 1/2 teaspoon liquid soap in 1 liter water. Spray on affected areas.",
                "effectiveness_rating": 3,
                "application_frequency": "Every 3-5 days"
            }
        ],
        "commercial_products": [
            {
                "product_name": "Mancozeb 75% WP",
                "brand": "UPL",
                "price_inr": 320,
                "volume_size": "500g",
                "effectiveness_rating": 4,
                "amazon_link": "#",
                "flipkart_link": "#",
                "bigbasket_link": "#"
            }
        ]
    },
    
    "Blast Disease": {
        "scientific_name": "Pyricularia oryzae",
        "severity_indicators": {
            "low": "Few scattered lesions",
            "medium": "Multiple lesions on several leaves",
            "high": "Extensive lesions, neck blast present"
        },
        "symptoms": [
            "Diamond-shaped lesions with gray centers",
            "Brown margins around lesions",
            "Neck blast causing panicle death",
            "Leaf blast on young leaves"
        ],
        "description": "Rice Blast is one of the most devastating diseases of rice worldwide, caused by the fungus Pyricularia oryzae. It can affect all above-ground parts of the plant.",
        "fertilizer_recommendations": [
            "Avoid excessive nitrogen fertilization",
            "Apply silicon-based fertilizers",
            "Use slow-release nitrogen sources",
            "Maintain balanced NPK ratio"
        ],
        "natural_treatments": [],
        "commercial_products": [
            {
                "product_name": "Tricyclazole 75% WP",
                "brand": "Bayer",
                "price_inr": 550,
                "volume_size": "100g",
                "effectiveness_rating": 5,
                "amazon_link": "#",
                "flipkart_link": "#",
                "bigbasket_link": "#"
            }
        ]
    },
    
    "Healthy Rice": {
        "scientific_name": "N/A",
        "severity_indicators": {
            "low": "N/A",
            "medium": "N/A",
            "high": "N/A"
        },
        "symptoms": [
            "Vibrant green leaves",
            "No visible lesions or spots",
            "Healthy growth pattern",
            "Normal leaf color and texture"
        ],
        "description": "The rice plant appears healthy with no signs of disease or nutrient deficiency. Continue regular monitoring and preventive care.",
        "fertilizer_recommendations": [
            "Continue regular NPK application as per schedule",
            "Maintain soil pH between 5.5-6.5",
            "Apply micronutrients if needed",
            "Use organic matter for soil health"
        ],
        "natural_treatments": [],
        "commercial_products": []
    },
    
    # Add more diseases as needed
    "Tungro": {
        "scientific_name": "Rice tungro bacilliform virus (RTBV) and Rice tungro spherical virus (RTSV)",
        "severity_indicators": {
            "low": "Few plants affected",
            "medium": "10-30% plants showing symptoms",
            "high": "> 30% plants affected"
        },
        "symptoms": [
            "Yellow or orange-yellow discoloration of leaves",
            "Stunted growth",
            "Reduced tillering",
            "Delayed flowering"
        ],
        "description": "Tungro is a viral disease transmitted by green leafhoppers. It's one of the most important rice diseases in South and Southeast Asia.",
        "fertilizer_recommendations": [
            "Apply balanced fertilizer to strengthen plants",
            "Avoid excessive nitrogen",
            "Use silicon to improve plant resistance"
        ],
        "natural_treatments": [
            {
                "treatment_name": "Neem Extract",
                "ingredients": ["Neem leaves", "Water"],
                "instructions": "Boil neem leaves in water, cool and spray to repel vectors.",
                "effectiveness_rating": 2,
                "application_frequency": "Weekly"
            }
        ],
        "commercial_products": []
    }
}

def get_disease_info(disease_name: str) -> dict:
    """Get detailed information about a rice disease"""
    return RICE_DISEASES.get(disease_name, {})

def get_all_diseases() -> list:
    """Get list of all rice diseases"""
    return list(RICE_DISEASES.keys())
