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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      alert_escalations: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by_user_id: string | null
          alert_type: string
          escalated_to_user_ids: string[] | null
          extern_id: string
          id: string
          resolution_notes: string | null
          resolved_at: string | null
          severity: string
          triggered_at: string | null
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by_user_id?: string | null
          alert_type: string
          escalated_to_user_ids?: string[] | null
          extern_id: string
          id?: string
          resolution_notes?: string | null
          resolved_at?: string | null
          severity: string
          triggered_at?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by_user_id?: string | null
          alert_type?: string
          escalated_to_user_ids?: string[] | null
          extern_id?: string
          id?: string
          resolution_notes?: string | null
          resolved_at?: string | null
          severity?: string
          triggered_at?: string | null
        }
        Relationships: []
      }
      automation_rules: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          last_triggered_at: string | null
          notification_template: string
          recipients: Json
          rule_name: string
          rule_type: string
          trigger_condition: string
          trigger_value: Json | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          last_triggered_at?: string | null
          notification_template: string
          recipients: Json
          rule_name: string
          rule_type: string
          trigger_condition: string
          trigger_value?: Json | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          last_triggered_at?: string | null
          notification_template?: string
          recipients?: Json
          rule_name?: string
          rule_type?: string
          trigger_condition?: string
          trigger_value?: Json | null
        }
        Relationships: []
      }
      check_in_schedule: {
        Row: {
          check_in_type: string
          completed_at: string | null
          created_at: string | null
          extern_id: string
          id: string
          notes: string | null
          scheduled_by_user_id: string
          scheduled_date: string
          status: string | null
        }
        Insert: {
          check_in_type: string
          completed_at?: string | null
          created_at?: string | null
          extern_id: string
          id?: string
          notes?: string | null
          scheduled_by_user_id: string
          scheduled_date: string
          status?: string | null
        }
        Update: {
          check_in_type?: string
          completed_at?: string | null
          created_at?: string | null
          extern_id?: string
          id?: string
          notes?: string | null
          scheduled_by_user_id?: string
          scheduled_date?: string
          status?: string | null
        }
        Relationships: []
      }
      externs: {
        Row: {
          created_at: string | null
          current_unit: string
          email: string
          expected_graduation: string
          facility: string
          hire_date: string | null
          hours_completed: number
          hours_required: number
          id: string
          interview_date: string | null
          is_conversion_eligible: boolean
          last_check_in: string | null
          manager: string
          name: string
          offer_date: string | null
          performance_rating: number
          phone: string
          photo: string | null
          preceptor: string | null
          program: string
          readiness_level: string
          readiness_score: number
          school: string
          skills_completed: number
          skills_required: number
          start_date: string
          status: string
        }
        Insert: {
          created_at?: string | null
          current_unit: string
          email: string
          expected_graduation: string
          facility: string
          hire_date?: string | null
          hours_completed?: number
          hours_required: number
          id: string
          interview_date?: string | null
          is_conversion_eligible?: boolean
          last_check_in?: string | null
          manager: string
          name: string
          offer_date?: string | null
          performance_rating: number
          phone: string
          photo?: string | null
          preceptor?: string | null
          program: string
          readiness_level: string
          readiness_score: number
          school: string
          skills_completed?: number
          skills_required: number
          start_date: string
          status: string
        }
        Update: {
          created_at?: string | null
          current_unit?: string
          email?: string
          expected_graduation?: string
          facility?: string
          hire_date?: string | null
          hours_completed?: number
          hours_required?: number
          id?: string
          interview_date?: string | null
          is_conversion_eligible?: boolean
          last_check_in?: string | null
          manager?: string
          name?: string
          offer_date?: string | null
          performance_rating?: number
          phone?: string
          photo?: string | null
          preceptor?: string | null
          program?: string
          readiness_level?: string
          readiness_score?: number
          school?: string
          skills_completed?: number
          skills_required?: number
          start_date?: string
          status?: string
        }
        Relationships: []
      }
      feedback_submissions: {
        Row: {
          areas_for_improvement: string | null
          areas_of_strength: string | null
          created_at: string | null
          extern_id: string
          feedback_text: string | null
          id: string
          rating: number | null
          skills_assessed: Json | null
          submission_type: string
          submitted_by_name: string
          submitted_by_user_id: string
        }
        Insert: {
          areas_for_improvement?: string | null
          areas_of_strength?: string | null
          created_at?: string | null
          extern_id: string
          feedback_text?: string | null
          id?: string
          rating?: number | null
          skills_assessed?: Json | null
          submission_type: string
          submitted_by_name: string
          submitted_by_user_id: string
        }
        Update: {
          areas_for_improvement?: string | null
          areas_of_strength?: string | null
          created_at?: string | null
          extern_id?: string
          feedback_text?: string | null
          id?: string
          rating?: number | null
          skills_assessed?: Json | null
          submission_type?: string
          submitted_by_name?: string
          submitted_by_user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_required: boolean | null
          action_url: string | null
          category: string
          created_at: string | null
          expires_at: string | null
          extern_id: string | null
          id: string
          is_read: boolean | null
          message: string
          priority: string
          read_at: string | null
          related_entity_id: string | null
          related_entity_type: string | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          action_required?: boolean | null
          action_url?: string | null
          category: string
          created_at?: string | null
          expires_at?: string | null
          extern_id?: string | null
          id?: string
          is_read?: boolean | null
          message: string
          priority?: string
          read_at?: string | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          action_required?: boolean | null
          action_url?: string | null
          category?: string
          created_at?: string | null
          expires_at?: string | null
          extern_id?: string | null
          id?: string
          is_read?: boolean | null
          message?: string
          priority?: string
          read_at?: string | null
          related_entity_id?: string | null
          related_entity_type?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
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
