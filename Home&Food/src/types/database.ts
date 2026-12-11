/**
 * The KitchenMate schema: one Row/Insert/Update triple per table.
 *
 * Generated from the Supabase project (ref fqdbwnajwmwznszgxhhm) with the
 * Supabase MCP `generate_typescript_types`. Regenerate and commit this file
 * after every migration — it is the single source of truth for column types.
 * The `household_id` column is present on every data table and is filled in by
 * the `current_household_id()` column default, so `Insert` leaves it optional.
 */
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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      categories: {
        Row: {
          color: string
          created_at: string
          household_id: string
          icon: string | null
          id: string
          name: string
          name_it: string | null
          name_zh: string | null
          sort_order: number
        }
        Insert: {
          color: string
          created_at?: string
          household_id?: string
          icon?: string | null
          id?: string
          name: string
          name_it?: string | null
          name_zh?: string | null
          sort_order?: number
        }
        Update: {
          color?: string
          created_at?: string
          household_id?: string
          icon?: string | null
          id?: string
          name?: string
          name_it?: string | null
          name_zh?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "categories_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      household_invites: {
        Row: {
          created_at: string
          email: string
          household_id: string
          id: string
        }
        Insert: {
          created_at?: string
          email: string
          household_id: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          household_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "household_invites_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      household_members: {
        Row: {
          created_at: string
          household_id: string
          id: string
          role: string
          user_id: string
        }
        Insert: {
          created_at?: string
          household_id: string
          id?: string
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          household_id?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "household_members_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      households: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      ingredient_lines: {
        Row: {
          household_id: string
          id: string
          name_en: string
          name_it: string | null
          name_zh: string | null
          quantity: number | null
          recipe_id: string
          sort_order: number
          unit: string | null
        }
        Insert: {
          household_id?: string
          id?: string
          name_en: string
          name_it?: string | null
          name_zh?: string | null
          quantity?: number | null
          recipe_id: string
          sort_order?: number
          unit?: string | null
        }
        Update: {
          household_id?: string
          id?: string
          name_en?: string
          name_it?: string | null
          name_zh?: string | null
          quantity?: number | null
          recipe_id?: string
          sort_order?: number
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ingredient_lines_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ingredient_lines_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      pantry_items: {
        Row: {
          category_id: string | null
          created_at: string
          household_id: string
          id: string
          name_en: string
          name_it: string | null
          name_zh: string | null
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          household_id?: string
          id?: string
          name_en: string
          name_it?: string | null
          name_zh?: string | null
        }
        Update: {
          category_id?: string | null
          created_at?: string
          household_id?: string
          id?: string
          name_en?: string
          name_it?: string | null
          name_zh?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pantry_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pantry_items_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_slot_recipes: {
        Row: {
          household_id: string
          id: string
          recipe_id: string
          servings: number
          slot_id: string
          sort_order: number
        }
        Insert: {
          household_id?: string
          id?: string
          recipe_id: string
          servings?: number
          slot_id: string
          sort_order?: number
        }
        Update: {
          household_id?: string
          id?: string
          recipe_id?: string
          servings?: number
          slot_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "plan_slot_recipes_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_slot_recipes_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_slot_recipes_slot_id_fkey"
            columns: ["slot_id"]
            isOneToOne: false
            referencedRelation: "plan_slots"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_slots: {
        Row: {
          cook_home: boolean
          cooked_at: string | null
          date: string
          eat_out: boolean
          household_id: string
          id: string
          meal_type: string
          takeaway: boolean
        }
        Insert: {
          cook_home?: boolean
          cooked_at?: string | null
          date: string
          eat_out?: boolean
          household_id?: string
          id?: string
          meal_type: string
          takeaway?: boolean
        }
        Update: {
          cook_home?: boolean
          cooked_at?: string | null
          date?: string
          eat_out?: boolean
          household_id?: string
          id?: string
          meal_type?: string
          takeaway?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "plan_slots_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_photos: {
        Row: {
          household_id: string
          id: string
          recipe_id: string
          sort_order: number
          url: string
        }
        Insert: {
          household_id?: string
          id?: string
          recipe_id: string
          sort_order?: number
          url: string
        }
        Update: {
          household_id?: string
          id?: string
          recipe_id?: string
          sort_order?: number
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "recipe_photos_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_photos_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_tags: {
        Row: {
          household_id: string
          recipe_id: string
          tag_id: string
        }
        Insert: {
          household_id?: string
          recipe_id: string
          tag_id: string
        }
        Update: {
          household_id?: string
          recipe_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recipe_tags_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_tags_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes: {
        Row: {
          created_at: string
          household_id: string
          id: string
          steps_en: string
          steps_it: string | null
          steps_zh: string | null
          title_en: string
          title_it: string | null
          title_zh: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          household_id?: string
          id?: string
          steps_en: string
          steps_it?: string | null
          steps_zh?: string | null
          title_en: string
          title_it?: string | null
          title_zh?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          household_id?: string
          id?: string
          steps_en?: string
          steps_it?: string | null
          steps_zh?: string | null
          title_en?: string
          title_it?: string | null
          title_zh?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recipes_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_visits: {
        Row: {
          comments: string | null
          created_at: string
          household_id: string
          id: string
          restaurant_id: string
          score_environment: number
          score_location: number
          score_pricing: number
          score_service: number
          score_taste: number
          updated_at: string
          visit_date: string
        }
        Insert: {
          comments?: string | null
          created_at?: string
          household_id?: string
          id?: string
          restaurant_id: string
          score_environment: number
          score_location: number
          score_pricing: number
          score_service: number
          score_taste: number
          updated_at?: string
          visit_date: string
        }
        Update: {
          comments?: string | null
          created_at?: string
          household_id?: string
          id?: string
          restaurant_id?: string
          score_environment?: number
          score_location?: number
          score_pricing?: number
          score_service?: number
          score_taste?: number
          updated_at?: string
          visit_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_visits_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "restaurant_visits_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurants: {
        Row: {
          created_at: string
          household_id: string
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          household_id?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          household_id?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurants_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      shopping_dismissals: {
        Row: {
          created_at: string
          household_id: string
          id: string
          item_key: string
        }
        Insert: {
          created_at?: string
          household_id?: string
          id?: string
          item_key: string
        }
        Update: {
          created_at?: string
          household_id?: string
          id?: string
          item_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopping_dismissals_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      shopping_list_items: {
        Row: {
          category_id: string | null
          checked: boolean
          created_at: string
          household_id: string
          id: string
          item_key: string | null
          name_en: string
          name_it: string | null
          name_zh: string | null
          quantity: number | null
          source: string
          unit: string | null
        }
        Insert: {
          category_id?: string | null
          checked?: boolean
          created_at?: string
          household_id?: string
          id?: string
          item_key?: string | null
          name_en: string
          name_it?: string | null
          name_zh?: string | null
          quantity?: number | null
          source: string
          unit?: string | null
        }
        Update: {
          category_id?: string | null
          checked?: boolean
          created_at?: string
          household_id?: string
          id?: string
          item_key?: string | null
          name_en?: string
          name_it?: string | null
          name_zh?: string | null
          quantity?: number | null
          source?: string
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shopping_list_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopping_list_items_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
      tags: {
        Row: {
          category: string
          household_id: string
          id: string
          label_en: string
          label_it: string
          label_zh: string
        }
        Insert: {
          category: string
          household_id?: string
          id?: string
          label_en: string
          label_it: string
          label_zh: string
        }
        Update: {
          category?: string
          household_id?: string
          id?: string
          label_en?: string
          label_it?: string
          label_zh?: string
        }
        Relationships: [
          {
            foreignKeyName: "tags_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      current_household_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
