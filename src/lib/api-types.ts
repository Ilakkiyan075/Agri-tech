export interface DiagnosisResult {
    disease: string;
    confidence: number;
    severity: 'Low' | 'Medium' | 'High';
    crop_type: string;
    symptoms: string[];
    description: string;
    fertilizer_recommendations?: string[];
    natural_treatments: {
        id?: string;
        treatment_name: string;
        ingredients: string[];
        instructions: string;
        effectiveness_rating: number;
        application_frequency: string;
        disease_id?: string;
    }[];
    commercial_products: {
        id?: string;
        product_name: string;
        brand: string;
        price_inr: number;
        volume_size: string;
        effectiveness_rating: number;
        amazon_link?: string;
        flipkart_link?: string;
        bigbasket_link?: string;
        disease_id?: string;
    }[];
    analysis_id?: string;
}

export interface AnalysisErrorResponse {
    error: string;
    details?: string;
}
