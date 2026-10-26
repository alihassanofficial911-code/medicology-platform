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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      admin_totp_secrets: {
        Row: {
          encrypted_secret: string
          recovery_codes: Json | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          encrypted_secret: string
          recovery_codes?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          encrypted_secret?: string
          recovery_codes?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_totp_secrets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attempts: {
        Row: {
          created_at: string | null
          id: string
          is_correct: boolean
          mode: string
          question_id: string
          selected_answer: number
          session_id: string | null
          time_spent_seconds: number | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_correct: boolean
          mode?: string
          question_id: string
          selected_answer: number
          session_id?: string | null
          time_spent_seconds?: number | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_correct?: boolean
          mode?: string
          question_id?: string
          selected_answer?: number
          session_id?: string | null
          time_spent_seconds?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attempts_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attempts_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "student_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attempts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      chapters: {
        Row: {
          created_at: string | null
          display_order: number | null
          id: string
          name_ar: string
          name_en: string
          subject_id: string
        }
        Insert: {
          created_at?: string | null
          display_order?: number | null
          id: string
          name_ar: string
          name_en: string
          subject_id: string
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          name_ar?: string
          name_en?: string
          subject_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chapters_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      device_resets: {
        Row: {
          admin_id: string | null
          created_at: string | null
          id: string
          reason: string
          user_id: string
        }
        Insert: {
          admin_id?: string | null
          created_at?: string | null
          id?: string
          reason: string
          user_id: string
        }
        Update: {
          admin_id?: string | null
          created_at?: string | null
          id?: string
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "device_resets_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "device_resets_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      device_switches: {
        Row: {
          created_at: string | null
          id: string
          ip_address: string | null
          new_device_id: string
          old_device_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          new_device_id: string
          old_device_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          ip_address?: string | null
          new_device_id?: string
          old_device_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "device_switches_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      devices: {
        Row: {
          created_at: string | null
          device_id: string
          device_name: string
          hardware_fingerprint: string | null
          id: string
          ip_address: string | null
          last_active_at: string | null
          os_family: string | null
          user_agent: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          device_id: string
          device_name: string
          hardware_fingerprint?: string | null
          id?: string
          ip_address?: string | null
          last_active_at?: string | null
          os_family?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          device_id?: string
          device_name?: string
          hardware_fingerprint?: string | null
          id?: string
          ip_address?: string | null
          last_active_at?: string | null
          os_family?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "devices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mistakes: {
        Row: {
          box: number
          consecutive_correct: number | null
          created_at: string | null
          id: string
          last_reviewed_at: string | null
          next_review_at: string | null
          question_id: string
          user_id: string
        }
        Insert: {
          box?: number
          consecutive_correct?: number | null
          created_at?: string | null
          id?: string
          last_reviewed_at?: string | null
          next_review_at?: string | null
          question_id: string
          user_id: string
        }
        Update: {
          box?: number
          consecutive_correct?: number | null
          created_at?: string | null
          id?: string
          last_reviewed_at?: string | null
          next_review_at?: string | null
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mistakes_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mistakes_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "student_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mistakes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      modules: {
        Row: {
          created_at: string | null
          display_order: number | null
          icon: string
          id: string
          name_ar: string
          name_en: string
          questions_count: number | null
          slug: string
          year_level: number | null
        }
        Insert: {
          created_at?: string | null
          display_order?: number | null
          icon?: string
          id: string
          name_ar: string
          name_en: string
          questions_count?: number | null
          slug: string
          year_level?: number | null
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          icon?: string
          id?: string
          name_ar?: string
          name_en?: string
          questions_count?: number | null
          slug?: string
          year_level?: number | null
        }
        Relationships: []
      }
      notes: {
        Row: {
          created_at: string | null
          id: string
          note: string
          question_id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          note: string
          question_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          note?: string
          question_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notes_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "student_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          admin_note: string | null
          amount: number
          created_at: string | null
          currency: string | null
          id: string
          method: string
          paymob_order_id: string | null
          paymob_transaction_id: string | null
          plan_type: string
          proof_image_url: string | null
          reviewed_at: string | null
          sender_number: string | null
          status: string
          subject_id: string | null
          transfer_ref: string | null
          user_id: string
          year_level: number | null
        }
        Insert: {
          admin_note?: string | null
          amount: number
          created_at?: string | null
          currency?: string | null
          id?: string
          method: string
          paymob_order_id?: string | null
          paymob_transaction_id?: string | null
          plan_type: string
          proof_image_url?: string | null
          reviewed_at?: string | null
          sender_number?: string | null
          status?: string
          subject_id?: string | null
          transfer_ref?: string | null
          user_id: string
          year_level?: number | null
        }
        Update: {
          admin_note?: string | null
          amount?: number
          created_at?: string | null
          currency?: string | null
          id?: string
          method?: string
          paymob_order_id?: string | null
          paymob_transaction_id?: string | null
          plan_type?: string
          proof_image_url?: string | null
          reviewed_at?: string | null
          sender_number?: string | null
          status?: string
          subject_id?: string | null
          transfer_ref?: string | null
          user_id?: string
          year_level?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          api_requests_count: number | null
          created_at: string | null
          daily_answer_count: number | null
          daily_answer_date: string | null
          daily_streak: number | null
          email: string
          full_name: string | null
          id: string
          is_suspended: boolean | null
          last_active_at: string | null
          name: string
          role: string
          status: string | null
          streak_count: number | null
          subscription_tier: string | null
          suspended_at: string | null
          suspension_reason: string | null
          target_exam_date: string | null
          university: string | null
          updated_at: string | null
          year_level: number | null
        }
        Insert: {
          api_requests_count?: number | null
          created_at?: string | null
          daily_answer_count?: number | null
          daily_answer_date?: string | null
          daily_streak?: number | null
          email: string
          full_name?: string | null
          id: string
          is_suspended?: boolean | null
          last_active_at?: string | null
          name: string
          role?: string
          status?: string | null
          streak_count?: number | null
          subscription_tier?: string | null
          suspended_at?: string | null
          suspension_reason?: string | null
          target_exam_date?: string | null
          university?: string | null
          updated_at?: string | null
          year_level?: number | null
        }
        Update: {
          api_requests_count?: number | null
          created_at?: string | null
          daily_answer_count?: number | null
          daily_answer_date?: string | null
          daily_streak?: number | null
          email?: string
          full_name?: string | null
          id?: string
          is_suspended?: boolean | null
          last_active_at?: string | null
          name?: string
          role?: string
          status?: string | null
          streak_count?: number | null
          subscription_tier?: string | null
          suspended_at?: string | null
          suspension_reason?: string | null
          target_exam_date?: string | null
          university?: string | null
          updated_at?: string | null
          year_level?: number | null
        }
        Relationships: []
      }
      promo_codes: {
        Row: {
          code: string
          created_at: string | null
          description: string | null
          discount_percent: number
          duration_days: number
          expires_at: string | null
          id: string
          is_active: boolean | null
          max_uses: number
          plan_type: string
          subject_id: string | null
          times_used: number
          year_level: number | null
        }
        Insert: {
          code: string
          created_at?: string | null
          description?: string | null
          discount_percent: number
          duration_days?: number
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          max_uses?: number
          plan_type: string
          subject_id?: string | null
          times_used?: number
          year_level?: number | null
        }
        Update: {
          code?: string
          created_at?: string | null
          description?: string | null
          discount_percent?: number
          duration_days?: number
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          max_uses?: number
          plan_type?: string
          subject_id?: string | null
          times_used?: number
          year_level?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "promo_codes_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      question_reports: {
        Row: {
          admin_note: string | null
          created_at: string | null
          details: string
          id: string
          question_id: string
          reason: string
          resolved_at: string | null
          status: string
          user_email: string | null
          user_id: string | null
          user_name: string | null
        }
        Insert: {
          admin_note?: string | null
          created_at?: string | null
          details: string
          id?: string
          question_id: string
          reason: string
          resolved_at?: string | null
          status?: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          admin_note?: string | null
          created_at?: string | null
          details?: string
          id?: string
          question_id?: string
          reason?: string
          resolved_at?: string | null
          status?: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "question_reports_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_reports_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "student_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_reports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          chapter_id: string | null
          correct_answer: number
          correct_option: number | null
          created_at: string | null
          difficulty: string
          difficulty_source: string
          explanation: string
          id: string
          image_url: string | null
          is_active: boolean | null
          is_free_trial: boolean | null
          mnemonic: string | null
          module_id: string | null
          options: Json
          question_text: string | null
          reference: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          source: string | null
          subject_id: string
          text: string
          type: string
          university: string | null
          updated_at: string | null
          year: number | null
        }
        Insert: {
          chapter_id?: string | null
          correct_answer: number
          correct_option?: number | null
          created_at?: string | null
          difficulty?: string
          difficulty_source?: string
          explanation: string
          id: string
          image_url?: string | null
          is_active?: boolean | null
          is_free_trial?: boolean | null
          mnemonic?: string | null
          module_id?: string | null
          options?: Json
          question_text?: string | null
          reference?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          source?: string | null
          subject_id: string
          text: string
          type?: string
          university?: string | null
          updated_at?: string | null
          year?: number | null
        }
        Update: {
          chapter_id?: string | null
          correct_answer?: number
          correct_option?: number | null
          created_at?: string | null
          difficulty?: string
          difficulty_source?: string
          explanation?: string
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          is_free_trial?: boolean | null
          mnemonic?: string | null
          module_id?: string | null
          options?: Json
          question_text?: string | null
          reference?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          source?: string | null
          subject_id?: string
          text?: string
          type?: string
          university?: string | null
          updated_at?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "questions_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_sessions: {
        Row: {
          answers: Json | null
          completed: boolean | null
          completed_at: string | null
          correct_answers: number | null
          id: string
          mode: string
          module_id: string | null
          question_ids: Json | null
          score: number | null
          started_at: string | null
          time_spent_seconds: number | null
          total_questions: number
          user_id: string | null
          wrong_answers: number | null
        }
        Insert: {
          answers?: Json | null
          completed?: boolean | null
          completed_at?: string | null
          correct_answers?: number | null
          id: string
          mode?: string
          module_id?: string | null
          question_ids?: Json | null
          score?: number | null
          started_at?: string | null
          time_spent_seconds?: number | null
          total_questions?: number
          user_id?: string | null
          wrong_answers?: number | null
        }
        Update: {
          answers?: Json | null
          completed?: boolean | null
          completed_at?: string | null
          correct_answers?: number | null
          id?: string
          mode?: string
          module_id?: string | null
          question_ids?: Json | null
          score?: number | null
          started_at?: string | null
          time_spent_seconds?: number | null
          total_questions?: number
          user_id?: string | null
          wrong_answers?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "quiz_sessions_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      redemptions: {
        Row: {
          id: string
          promo_code_id: string
          redeemed_at: string | null
          user_id: string
        }
        Insert: {
          id?: string
          promo_code_id: string
          redeemed_at?: string | null
          user_id: string
        }
        Update: {
          id?: string
          promo_code_id?: string
          redeemed_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "redemptions_promo_code_id_fkey"
            columns: ["promo_code_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "redemptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      refunds: {
        Row: {
          admin_note: string | null
          amount: number
          created_at: string | null
          days_since_purchase: number | null
          id: string
          questions_solved_count: number | null
          reason: string
          reviewed_at: string | null
          status: string
          subscription_id: string | null
          user_id: string
        }
        Insert: {
          admin_note?: string | null
          amount: number
          created_at?: string | null
          days_since_purchase?: number | null
          id?: string
          questions_solved_count?: number | null
          reason: string
          reviewed_at?: string | null
          status?: string
          subscription_id?: string | null
          user_id: string
        }
        Update: {
          admin_note?: string | null
          amount?: number
          created_at?: string | null
          days_since_purchase?: number | null
          id?: string
          questions_solved_count?: number | null
          reason?: string
          reviewed_at?: string | null
          status?: string
          subscription_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "refunds_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "refunds_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reports: {
        Row: {
          admin_note: string | null
          created_at: string | null
          details: string
          id: string
          question_id: string
          reason: string
          resolved_at: string | null
          status: string
          user_email: string | null
          user_id: string | null
          user_name: string | null
        }
        Insert: {
          admin_note?: string | null
          created_at?: string | null
          details: string
          id?: string
          question_id: string
          reason: string
          resolved_at?: string | null
          status?: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          admin_note?: string | null
          created_at?: string | null
          details?: string
          id?: string
          question_id?: string
          reason?: string
          resolved_at?: string | null
          status?: string
          user_email?: string | null
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reports_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "student_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string | null
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string | null
          value: Json
        }
        Update: {
          key?: string
          updated_at?: string | null
          value?: Json
        }
        Relationships: []
      }
      subjects: {
        Row: {
          created_at: string | null
          description_ar: string | null
          description_en: string | null
          display_order: number | null
          icon: string
          id: string
          is_active: boolean | null
          name_ar: string
          name_en: string
          year_level: number
        }
        Insert: {
          created_at?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number | null
          icon?: string
          id: string
          is_active?: boolean | null
          name_ar: string
          name_en: string
          year_level: number
        }
        Update: {
          created_at?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number | null
          icon?: string
          id?: string
          is_active?: boolean | null
          name_ar?: string
          name_en?: string
          year_level?: number
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string | null
          end_date: string
          id: string
          payment_method: string
          payment_ref: string | null
          plan_type: string
          price_paid: number | null
          start_date: string | null
          status: string
          subject_id: string | null
          user_id: string
          year_level: number | null
        }
        Insert: {
          created_at?: string | null
          end_date: string
          id?: string
          payment_method?: string
          payment_ref?: string | null
          plan_type: string
          price_paid?: number | null
          start_date?: string | null
          status?: string
          subject_id?: string | null
          user_id: string
          year_level?: number | null
        }
        Update: {
          created_at?: string | null
          end_date?: string
          id?: string
          payment_method?: string
          payment_ref?: string | null
          plan_type?: string
          price_paid?: number | null
          start_date?: string | null
          status?: string
          subject_id?: string | null
          user_id?: string
          year_level?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      suspension_alerts: {
        Row: {
          created_at: string | null
          id: string
          reason: string
          resolved_at: string | null
          user_email: string
          user_id: string
          user_name: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          reason: string
          resolved_at?: string | null
          user_email: string
          user_id: string
          user_name: string
        }
        Update: {
          created_at?: string | null
          id?: string
          reason?: string
          resolved_at?: string | null
          user_email?: string
          user_id?: string
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "suspension_alerts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      testimonials: {
        Row: {
          created_at: string | null
          id: string
          is_approved: boolean | null
          is_generated: boolean | null
          name: string
          quote_ar: string
          quote_en: string | null
          rating: number
          score_highlight: string | null
          university: string
          year_level: number
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_generated?: boolean | null
          name: string
          quote_ar: string
          quote_en?: string | null
          rating?: number
          score_highlight?: string | null
          university: string
          year_level: number
        }
        Update: {
          created_at?: string | null
          id?: string
          is_approved?: boolean | null
          is_generated?: boolean | null
          name?: string
          quote_ar?: string
          quote_en?: string | null
          rating?: number
          score_highlight?: string | null
          university?: string
          year_level?: number
        }
        Relationships: []
      }
      user_mistakes: {
        Row: {
          created_at: string | null
          id: string
          last_reviewed_at: string
          leitner_level: number
          next_review_date: string
          question_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          last_reviewed_at?: string
          leitner_level?: number
          next_review_date?: string
          question_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          last_reviewed_at?: string
          leitner_level?: number
          next_review_date?: string
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_mistakes_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_mistakes_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "student_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_mistakes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_stats: {
        Row: {
          accuracy_rate: number | null
          daily_activity: Json | null
          id: string
          longest_streak: number | null
          streak: number | null
          subject_progress: Json | null
          total_correct: number | null
          total_questions_solved: number | null
          total_wrong: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          accuracy_rate?: number | null
          daily_activity?: Json | null
          id?: string
          longest_streak?: number | null
          streak?: number | null
          subject_progress?: Json | null
          total_correct?: number | null
          total_questions_solved?: number | null
          total_wrong?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          accuracy_rate?: number | null
          daily_activity?: Json | null
          id?: string
          longest_streak?: number | null
          streak?: number | null
          subject_progress?: Json | null
          total_correct?: number | null
          total_questions_solved?: number | null
          total_wrong?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_stats_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      video_progress: {
        Row: {
          completed: boolean | null
          completed_at: string | null
          created_at: string | null
          id: string
          last_position_seconds: number | null
          total_watch_seconds: number | null
          updated_at: string | null
          user_id: string
          video_id: string
        }
        Insert: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          last_position_seconds?: number | null
          total_watch_seconds?: number | null
          updated_at?: string | null
          user_id: string
          video_id: string
        }
        Update: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          last_position_seconds?: number | null
          total_watch_seconds?: number | null
          updated_at?: string | null
          user_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_progress_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "videos"
            referencedColumns: ["id"]
          },
        ]
      }
      video_questions: {
        Row: {
          created_at: string | null
          display_order: number | null
          id: string
          question_id: string
          video_id: string
        }
        Insert: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          question_id: string
          video_id: string
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          question_id?: string
          video_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "student_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_questions_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "videos"
            referencedColumns: ["id"]
          },
        ]
      }
      videos: {
        Row: {
          chapter_id: string | null
          created_at: string | null
          description_ar: string | null
          description_en: string | null
          display_order: number | null
          duration_seconds: number | null
          id: string
          is_free_preview: boolean | null
          is_placeholder: boolean | null
          is_published: boolean | null
          linked_question_ids: Json | null
          provider: string
          provider_video_id: string
          subject_id: string
          thumbnail_url: string | null
          title_ar: string
          title_en: string
          transcript_ar: string | null
          transcript_en: string | null
          updated_at: string | null
        }
        Insert: {
          chapter_id?: string | null
          created_at?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number | null
          duration_seconds?: number | null
          id: string
          is_free_preview?: boolean | null
          is_placeholder?: boolean | null
          is_published?: boolean | null
          linked_question_ids?: Json | null
          provider?: string
          provider_video_id: string
          subject_id: string
          thumbnail_url?: string | null
          title_ar: string
          title_en: string
          transcript_ar?: string | null
          transcript_en?: string | null
          updated_at?: string | null
        }
        Update: {
          chapter_id?: string | null
          created_at?: string | null
          description_ar?: string | null
          description_en?: string | null
          display_order?: number | null
          duration_seconds?: number | null
          id?: string
          is_free_preview?: boolean | null
          is_placeholder?: boolean | null
          is_published?: boolean | null
          linked_question_ids?: Json | null
          provider?: string
          provider_video_id?: string
          subject_id?: string
          thumbnail_url?: string | null
          title_ar?: string
          title_en?: string
          transcript_ar?: string | null
          transcript_en?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "videos_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "videos_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      student_questions: {
        Row: {
          chapter_id: string | null
          created_at: string | null
          difficulty: string | null
          difficulty_source: string | null
          id: string | null
          image_url: string | null
          is_active: boolean | null
          options: Json | null
          reference: string | null
          review_status: string | null
          subject_id: string | null
          text: string | null
          type: string | null
          university: string | null
          updated_at: string | null
          year: number | null
        }
        Insert: {
          chapter_id?: string | null
          created_at?: string | null
          difficulty?: string | null
          difficulty_source?: string | null
          id?: string | null
          image_url?: string | null
          is_active?: boolean | null
          options?: Json | null
          reference?: string | null
          review_status?: string | null
          subject_id?: string | null
          text?: string | null
          type?: string | null
          university?: string | null
          updated_at?: string | null
          year?: number | null
        }
        Update: {
          chapter_id?: string | null
          created_at?: string | null
          difficulty?: string | null
          difficulty_source?: string | null
          id?: string | null
          image_url?: string | null
          is_active?: boolean | null
          options?: Json | null
          reference?: string | null
          review_status?: string | null
          subject_id?: string | null
          text?: string | null
          type?: string | null
          university?: string | null
          updated_at?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "questions_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      current_user_year: { Args: never; Returns: number }
      get_video_play_info: { Args: { p_video_id: string }; Returns: Json }
      has_active_subject_subscription: {
        Args: { sub_id: string }
        Returns: boolean
      }
      is_admin: { Args: never; Returns: boolean }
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
