export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      commercial_products: {
        Row: {
          active_ingredients: string[] | null
          amazon_link: string | null
          application_method: string | null
          bigbasket_link: string | null
          brand: string | null
          created_at: string
          disease_id: string | null
          effectiveness_rating: number | null
          flipkart_link: string | null
          id: string
          price_inr: number | null
          product_name: string
          updated_at: string
          volume_size: string | null
        }
        Insert: {
          active_ingredients?: string[] | null
          amazon_link?: string | null
          application_method?: string | null
          bigbasket_link?: string | null
          brand?: string | null
          created_at?: string
          disease_id?: string | null
          effectiveness_rating?: number | null
          flipkart_link?: string | null
          id?: string
          price_inr?: number | null
          product_name: string
          updated_at?: string
          volume_size?: string | null
        }
        Update: {
          active_ingredients?: string[] | null
          amazon_link?: string | null
          application_method?: string | null
          bigbasket_link?: string | null
          brand?: string | null
          created_at?: string
          disease_id?: string | null
          effectiveness_rating?: number | null
          flipkart_link?: string | null
          id?: string
          price_inr?: number | null
          product_name?: string
          updated_at?: string
          volume_size?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commercial_products_disease_id_fkey"
            columns: ["disease_id"]
            isOneToOne: false
            referencedRelation: "diseases"
            referencedColumns: ["id"]
          },
        ]
      }
      crop_analyses: {
        Row: {
          analysis_result: Json | null
          confidence_score: number | null
          created_at: string
          detected_disease_id: string | null
          id: string
          image_url: string | null
          severity: string | null
          user_id: string | null
        }
        Insert: {
          analysis_result?: Json | null
          confidence_score?: number | null
          created_at?: string
          detected_disease_id?: string | null
          id?: string
          image_url?: string | null
          severity?: string | null
          user_id?: string | null
        }
        Update: {
          analysis_result?: Json | null
          confidence_score?: number | null
          created_at?: string
          detected_disease_id?: string | null
          id?: string
          image_url?: string | null
          severity?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crop_analyses_detected_disease_id_fkey"
            columns: ["detected_disease_id"]
            isOneToOne: false
            referencedRelation: "diseases"
            referencedColumns: ["id"]
          },
        ]
      }
      crop_types: {
        Row: {
          common_diseases: string[] | null
          created_at: string
          id: string
          name: string
          scientific_name: string | null
        }
        Insert: {
          common_diseases?: string[] | null
          created_at?: string
          id?: string
          name: string
          scientific_name?: string | null
        }
        Update: {
          common_diseases?: string[] | null
          created_at?: string
          id?: string
          name?: string
          scientific_name?: string | null
        }
        Relationships: []
      }
      diseases: {
        Row: {
          affected_crops: string[] | null
          created_at: string
          description: string | null
          id: string
          name: string
          severity_levels: string[] | null
          symptoms: string[] | null
          updated_at: string
        }
        Insert: {
          affected_crops?: string[] | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          severity_levels?: string[] | null
          symptoms?: string[] | null
          updated_at?: string
        }
        Update: {
          affected_crops?: string[] | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          severity_levels?: string[] | null
          symptoms?: string[] | null
          updated_at?: string
        }
        Relationships: []
      }
      natural_treatments: {
        Row: {
          application_frequency: string | null
          created_at: string
          disease_id: string | null
          effectiveness_rating: number | null
          id: string
          ingredients: string[] | null
          instructions: string | null
          treatment_name: string
        }
        Insert: {
          application_frequency?: string | null
          created_at?: string
          disease_id?: string | null
          effectiveness_rating?: number | null
          id?: string
          ingredients?: string[] | null
          instructions?: string | null
          treatment_name: string
        }
        Update: {
          application_frequency?: string | null
          created_at?: string
          disease_id?: string | null
          effectiveness_rating?: number | null
          id?: string
          ingredients?: string[] | null
          instructions?: string | null
          treatment_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "natural_treatments_disease_id_fkey"
            columns: ["disease_id"]
            isOneToOne: false
            referencedRelation: "diseases"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
