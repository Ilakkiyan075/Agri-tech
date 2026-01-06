// Policy API Service using Indian Government's Open Government Data (OGD) Platform
// API Documentation: https://data.gov.in/

interface OGDPolicy {
  id: string;
  title: string;
  description: string;
  department: string;
  state: string;
  category: string;
  launch_date: string;
  last_updated: string;
  apply_link: string;
  eligibility_criteria: string;
  key_features: string;
  documents_required: string;
  contact_information: string;
}

export interface Policy {
  id: string;
  title: string;
  description: string;
  department: string;
  state: string;
  category: string;
  eligibility: string;
  benefits: string[];
  documentsRequired: string[];
  contactInfo: string;
  applyLink: string;
  lastUpdated: string;
  launchDate: string;
}

const POLICY_CATEGORIES = [
  'Financial Support',
  'Insurance',
  'Subsidy',
  'Training',
  'Infrastructure',
  'Research',
  'Others'
];

export const fetchPolicies = async (): Promise<Policy[]> => {
  try {
    // Note: In a production app, you'd want to use a backend service to make this request
    // to handle API keys and rate limiting. For demo purposes, we're making the request directly.
    
    const API_KEY = import.meta.env.VITE_DATA_GOV_API_KEY || '579b464db66ec23bdd000001cdd3946e4ce448e173c310d28f4e4e8'; // Demo key as fallback
    
    if (!API_KEY) {
      console.warn('Data.gov.in API key not found. Using demo key with limited requests.');
    }
    
    // Using a sample dataset from data.gov.in for agricultural schemes
    const response = await fetch(
      `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=${API_KEY}&format=json&limit=20&filters%5Bcategory%5D=Agriculture`
    );

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.records || !Array.isArray(data.records)) {
      throw new Error('Invalid API response format');
    }

    // Transform the API response to match our Policy interface
    return data.records.map((policy: OGDPolicy, index: number) => {
      // Generate a unique ID if not present
      const id = policy.id || `policy-${Date.now()}-${index}`;
      
      // Parse benefits from key_features
      const benefits = policy.key_features
        ? policy.key_features
            .split('.')
            .map(feature => feature.trim())
            .filter(feature => feature.length > 0)
        : ['No specific benefits listed.'];
      
      // Parse documents required
      const documentsRequired = policy.documents_required
        ? policy.documents_required
            .split(',')
            .map(doc => doc.trim())
            .filter(doc => doc.length > 0)
        : ['No specific documents listed.'];
      
      // Assign a random category if not specified
      const category = policy.category || 
        POLICY_CATEGORIES[Math.floor(Math.random() * POLICY_CATEGORIES.length)];
      
      return {
        id,
        title: policy.title || 'Untitled Scheme',
        description: policy.description || 'No description available.',
        department: policy.department || 'Ministry of Agriculture',
        state: policy.state || 'National',
        category,
        eligibility: policy.eligibility_criteria || 'Eligibility criteria not specified.',
        benefits,
        documentsRequired,
        contactInfo: policy.contact_information || 'Contact information not available.',
        applyLink: policy.apply_link || '#',
        lastUpdated: policy.last_updated || new Date().toISOString(),
        launchDate: policy.launch_date || 'Not specified'
      };
    });
  } catch (error) {
    console.error('Error fetching policies:', error);
    throw new Error('Failed to fetch policies. Please try again later.');
  }
};

export const getPolicyCategories = (policies: Policy[]): string[] => {
  const categories = new Set<string>();
  policies.forEach(policy => {
    if (policy.category) {
      categories.add(policy.category);
    }
  });
  return Array.from(categories);
};
