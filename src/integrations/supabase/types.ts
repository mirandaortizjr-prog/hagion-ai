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
      account_deletion_requests: {
        Row: {
          cancelled_at: string | null
          completed_at: string | null
          id: string
          notes: string | null
          requested_at: string
          scheduled_deletion_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          completed_at?: string | null
          id?: string
          notes?: string | null
          requested_at?: string
          scheduled_deletion_at?: string
          user_id: string
        }
        Update: {
          cancelled_at?: string | null
          completed_at?: string | null
          id?: string
          notes?: string | null
          requested_at?: string
          scheduled_deletion_at?: string
          user_id?: string
        }
        Relationships: []
      }
      church_members: {
        Row: {
          church_id: string
          joined_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          joined_at?: string
          role?: string
          user_id: string
        }
        Update: {
          church_id?: string
          joined_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "church_members_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      church_subscriptions: {
        Row: {
          church_id: string
          created_at: string
          current_period_end: string | null
          id: string
          owner_user_id: string
          revenuecat_product_id: string | null
          revenuecat_transaction_id: string | null
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          church_id: string
          created_at?: string
          current_period_end?: string | null
          id?: string
          owner_user_id: string
          revenuecat_product_id?: string | null
          revenuecat_transaction_id?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier?: string
          updated_at?: string
        }
        Update: {
          church_id?: string
          created_at?: string
          current_period_end?: string | null
          id?: string
          owner_user_id?: string
          revenuecat_product_id?: string | null
          revenuecat_transaction_id?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "church_subscriptions_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
        ]
      }
      churches: {
        Row: {
          banner_url: string | null
          city: string | null
          country: string | null
          created_at: string
          description: string | null
          featured_until: string | null
          id: string
          image_url: string | null
          invite_code: string
          is_featured: boolean
          location: string | null
          member_count: number
          name: string
          pastor_id: string | null
          pro_tier: string | null
          state: string | null
          updated_at: string
          verified: boolean
          website: string | null
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          featured_until?: string | null
          id?: string
          image_url?: string | null
          invite_code?: string
          is_featured?: boolean
          location?: string | null
          member_count?: number
          name: string
          pastor_id?: string | null
          pro_tier?: string | null
          state?: string | null
          updated_at?: string
          verified?: boolean
          website?: string | null
        }
        Update: {
          banner_url?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          featured_until?: string | null
          id?: string
          image_url?: string | null
          invite_code?: string
          is_featured?: boolean
          location?: string | null
          member_count?: number
          name?: string
          pastor_id?: string | null
          pro_tier?: string | null
          state?: string | null
          updated_at?: string
          verified?: boolean
          website?: string | null
        }
        Relationships: []
      }
      content_reports: {
        Row: {
          created_at: string
          details: string | null
          id: string
          reason: string
          reporter_id: string
          reviewer_notes: string | null
          status: string
          target_id: string
          target_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: string | null
          id?: string
          reason: string
          reporter_id: string
          reviewer_notes?: string | null
          status?: string
          target_id: string
          target_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          details?: string | null
          id?: string
          reason?: string
          reporter_id?: string
          reviewer_notes?: string | null
          status?: string
          target_id?: string
          target_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          created_at: string
          id: string
          last_message_at: string | null
          participant_id: string | null
          title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_message_at?: string | null
          participant_id?: string | null
          title?: string | null
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          last_message_at?: string | null
          participant_id?: string | null
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      daily_devotionals: {
        Row: {
          application_question_en: string
          application_question_es: string
          created_at: string
          day_of_year: number
          id: string
          prayer_en: string
          prayer_es: string
          reflection_en: string
          reflection_es: string
          scripture_ref_en: string
          scripture_ref_es: string
          scripture_text_en: string
          scripture_text_es: string
          title_en: string
          title_es: string
        }
        ComputedFields: never
        Insert: {
          application_question_en: string
          application_question_es: string
          created_at?: string
          day_of_year: number
          id?: string
          prayer_en: string
          prayer_es: string
          reflection_en: string
          reflection_es: string
          scripture_ref_en: string
          scripture_ref_es: string
          scripture_text_en: string
          scripture_text_es: string
          title_en: string
          title_es: string
        }
        Update: {
          application_question_en?: string
          application_question_es?: string
          created_at?: string
          day_of_year?: number
          id?: string
          prayer_en?: string
          prayer_es?: string
          reflection_en?: string
          reflection_es?: string
          scripture_ref_en?: string
          scripture_ref_es?: string
          scripture_text_en?: string
          scripture_text_es?: string
          title_en?: string
          title_es?: string
        }
        Relationships: []
      }
      daily_wisdom_stories: {
        Row: {
          content: string
          created_at: string
          era: string | null
          id: string
          law_interpretation: string | null
          law_observance: string | null
          law_statement: string | null
          law_transgression: string | null
          moral_takeaway: string | null
          subject: string
          theme: string
          title: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          era?: string | null
          id?: string
          law_interpretation?: string | null
          law_observance?: string | null
          law_statement?: string | null
          law_transgression?: string | null
          moral_takeaway?: string | null
          subject?: string
          theme: string
          title: string
        }
        Update: {
          content?: string
          created_at?: string
          era?: string | null
          id?: string
          law_interpretation?: string | null
          law_observance?: string | null
          law_statement?: string | null
          law_transgression?: string | null
          moral_takeaway?: string | null
          subject?: string
          theme?: string
          title?: string
        }
        Relationships: []
      }
      devotional_comment_reports: {
        Row: {
          comment_id: string
          created_at: string
          id: string
          reason: string | null
          reporter_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          id?: string
          reason?: string | null
          reporter_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          id?: string
          reason?: string | null
          reporter_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "devotional_comment_reports_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "devotional_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      devotional_comment_votes: {
        Row: {
          comment_id: string
          created_at: string
          id: string
          user_id: string
          vote: number
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          id?: string
          user_id: string
          vote: number
        }
        Update: {
          comment_id?: string
          created_at?: string
          id?: string
          user_id?: string
          vote?: number
        }
        Relationships: [
          {
            foreignKeyName: "devotional_comment_votes_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "devotional_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      devotional_comments: {
        Row: {
          author_avatar: string | null
          author_name: string | null
          content: string
          created_at: string
          devotional_id: string
          id: string
          is_hidden: boolean
          parent_id: string | null
          score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_avatar?: string | null
          author_name?: string | null
          content: string
          created_at?: string
          devotional_id: string
          id?: string
          is_hidden?: boolean
          parent_id?: string | null
          score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          author_avatar?: string | null
          author_name?: string | null
          content?: string
          created_at?: string
          devotional_id?: string
          id?: string
          is_hidden?: boolean
          parent_id?: string | null
          score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "devotional_comments_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "daily_devotionals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devotional_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "devotional_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      devotional_daily_pick: {
        Row: {
          created_at: string
          devotional_id: string
          language: string
          pick_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          devotional_id: string
          language?: string
          pick_date: string
        }
        Update: {
          created_at?: string
          devotional_id?: string
          language?: string
          pick_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "devotional_daily_pick_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "user_devotionals"
            referencedColumns: ["id"]
          },
        ]
      }
      discernment_usage: {
        Row: {
          count: number
          created_at: string
          feature: string
          id: string
          period_start: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          created_at?: string
          feature: string
          id?: string
          period_start?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          count?: number
          created_at?: string
          feature?: string
          id?: string
          period_start?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      event_attendees: {
        Row: {
          event_id: string
          id: string
          joined_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          id?: string
          joined_at?: string
          user_id: string
        }
        Update: {
          event_id?: string
          id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_attendees_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          attendee_count: number
          created_at: string
          creator_id: string | null
          description: string | null
          event_date: string
          id: string
          image_url: string | null
          is_sponsored: boolean
          location: string | null
          sponsored_until: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attendee_count?: number
          created_at?: string
          creator_id?: string | null
          description?: string | null
          event_date: string
          id?: string
          image_url?: string | null
          is_sponsored?: boolean
          location?: string | null
          sponsored_until?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          attendee_count?: number
          created_at?: string
          creator_id?: string | null
          description?: string | null
          event_date?: string
          id?: string
          image_url?: string | null
          is_sponsored?: boolean
          location?: string | null
          sponsored_until?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      featured_content: {
        Row: {
          created_at: string
          ends_at: string
          id: string
          kind: string
          link: string | null
          ref_id: string | null
          starts_at: string
          subtitle: string | null
          title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at?: string
          id?: string
          kind: string
          link?: string | null
          ref_id?: string | null
          starts_at?: string
          subtitle?: string | null
          title?: string | null
        }
        Update: {
          created_at?: string
          ends_at?: string
          id?: string
          kind?: string
          link?: string | null
          ref_id?: string | null
          starts_at?: string
          subtitle?: string | null
          title?: string | null
        }
        Relationships: []
      }
      follows: {
        Row: {
          created_at: string
          follower_id: string
          following_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follower_id: string
          following_id: string
          id?: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          following_id?: string
          id?: string
        }
        Relationships: []
      }
      friendships: {
        Row: {
          addressee_id: string
          created_at: string
          id: string
          requester_id: string
          responded_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          addressee_id: string
          created_at?: string
          id?: string
          requester_id: string
          responded_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          addressee_id?: string
          created_at?: string
          id?: string
          requester_id?: string
          responded_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      google_play_purchases: {
        Row: {
          acknowledged: boolean
          auto_renewing: boolean
          created_at: string
          expiry_time: string | null
          id: string
          last_verified_at: string
          order_id: string | null
          product_id: string
          purchase_token: string
          raw_response: Json | null
          start_time: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean
          auto_renewing?: boolean
          created_at?: string
          expiry_time?: string | null
          id?: string
          last_verified_at?: string
          order_id?: string | null
          product_id: string
          purchase_token: string
          raw_response?: Json | null
          start_time?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          acknowledged?: boolean
          auto_renewing?: boolean
          created_at?: string
          expiry_time?: string | null
          id?: string
          last_verified_at?: string
          order_id?: string | null
          product_id?: string
          purchase_token?: string
          raw_response?: Json | null
          start_time?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      group_members: {
        Row: {
          group_id: string
          id: string
          joined_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          group_id: string
          id?: string
          joined_at?: string
          user_id: string
        }
        Update: {
          group_id?: string
          id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          created_at: string
          creator_id: string | null
          description: string | null
          icon_url: string | null
          id: string
          member_count: number
          name: string
          room_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id?: string | null
          description?: string | null
          icon_url?: string | null
          id?: string
          member_count?: number
          name: string
          room_type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          creator_id?: string | null
          description?: string | null
          icon_url?: string | null
          id?: string
          member_count?: number
          name?: string
          room_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      hero_images: {
        Row: {
          approved_at: string | null
          created_at: string
          display_count: number
          first_displayed_at: string | null
          id: string
          image_url: string
          last_displayed_at: string | null
          rejection_reason: string | null
          status: string
          storage_path: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          created_at?: string
          display_count?: number
          first_displayed_at?: string | null
          id?: string
          image_url: string
          last_displayed_at?: string | null
          rejection_reason?: string | null
          status?: string
          storage_path: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          created_at?: string
          display_count?: number
          first_displayed_at?: string | null
          id?: string
          image_url?: string
          last_displayed_at?: string | null
          rejection_reason?: string | null
          status?: string
          storage_path?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      internal_cron_config: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      live_chat_messages: {
        Row: {
          author_avatar: string | null
          author_name: string | null
          content: string
          created_at: string
          id: string
          stream_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_avatar?: string | null
          author_name?: string | null
          content: string
          created_at?: string
          id?: string
          stream_id: string
          user_id: string
        }
        Update: {
          author_avatar?: string | null
          author_name?: string | null
          content?: string
          created_at?: string
          id?: string
          stream_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_chat_messages_stream_id_fkey"
            columns: ["stream_id"]
            isOneToOne: false
            referencedRelation: "live_streams"
            referencedColumns: ["id"]
          },
        ]
      }
      live_streams: {
        Row: {
          author_name: string
          created_at: string
          description: string | null
          ended_at: string | null
          id: string
          started_at: string
          status: string
          stream_url: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          user_id: string
          viewer_count: number
        }
        ComputedFields: never
        Insert: {
          author_name: string
          created_at?: string
          description?: string | null
          ended_at?: string | null
          id?: string
          started_at?: string
          status?: string
          stream_url?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          user_id: string
          viewer_count?: number
        }
        Update: {
          author_name?: string
          created_at?: string
          description?: string | null
          ended_at?: string | null
          id?: string
          started_at?: string
          status?: string
          stream_url?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          viewer_count?: number
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string | null
          conversation_id: string
          created_at: string
          id: string
          media_duration_ms: number | null
          media_type: string | null
          media_url: string | null
          read_at: string | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          conversation_id: string
          created_at?: string
          id?: string
          media_duration_ms?: number | null
          media_type?: string | null
          media_url?: string | null
          read_at?: string | null
          sender_id: string
        }
        Update: {
          content?: string | null
          conversation_id?: string
          created_at?: string
          id?: string
          media_duration_ms?: number | null
          media_type?: string | null
          media_url?: string | null
          read_at?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          actor_avatar: string | null
          actor_id: string | null
          actor_name: string | null
          body: string | null
          created_at: string
          entity_id: string | null
          id: string
          is_read: boolean
          link: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actor_avatar?: string | null
          actor_id?: string | null
          actor_name?: string | null
          body?: string | null
          created_at?: string
          entity_id?: string | null
          id?: string
          is_read?: boolean
          link?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          actor_avatar?: string | null
          actor_id?: string | null
          actor_name?: string | null
          body?: string | null
          created_at?: string
          entity_id?: string | null
          id?: string
          is_read?: boolean
          link?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      post_comments: {
        Row: {
          author_name: string | null
          content: string
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          content: string
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          author_name?: string | null
          content?: string
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_interactions: {
        Row: {
          created_at: string
          id: string
          interaction_type: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          interaction_type: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          interaction_type?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_interactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_votes: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_votes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          author_avatar: string | null
          author_name: string | null
          category: string
          church_id: string | null
          comment_count: number
          content: string
          created_at: string
          encourage_count: number
          group_id: string | null
          hot_score: number
          id: string
          is_anonymous: boolean
          is_sponsored: boolean
          like_count: number
          media_type: string | null
          media_url: string | null
          post_type: string
          pray_count: number
          sponsor_name: string | null
          sponsor_url: string | null
          sponsored_until: string | null
          updated_at: string
          user_id: string
          visibility: string
          vote_score: number
        }
        ComputedFields: never
        Insert: {
          author_avatar?: string | null
          author_name?: string | null
          category?: string
          church_id?: string | null
          comment_count?: number
          content: string
          created_at?: string
          encourage_count?: number
          group_id?: string | null
          hot_score?: number
          id?: string
          is_anonymous?: boolean
          is_sponsored?: boolean
          like_count?: number
          media_type?: string | null
          media_url?: string | null
          post_type?: string
          pray_count?: number
          sponsor_name?: string | null
          sponsor_url?: string | null
          sponsored_until?: string | null
          updated_at?: string
          user_id: string
          visibility?: string
          vote_score?: number
        }
        Update: {
          author_avatar?: string | null
          author_name?: string | null
          category?: string
          church_id?: string | null
          comment_count?: number
          content?: string
          created_at?: string
          encourage_count?: number
          group_id?: string | null
          hot_score?: number
          id?: string
          is_anonymous?: boolean
          is_sponsored?: boolean
          like_count?: number
          media_type?: string | null
          media_url?: string | null
          post_type?: string
          pray_count?: number
          sponsor_name?: string | null
          sponsor_url?: string | null
          sponsored_until?: string | null
          updated_at?: string
          user_id?: string
          visibility?: string
          vote_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "posts_church_id_fkey"
            columns: ["church_id"]
            isOneToOne: false
            referencedRelation: "churches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      prayer_comments: {
        Row: {
          author_avatar: string | null
          author_name: string | null
          content: string
          created_at: string
          id: string
          is_hidden: boolean
          parent_id: string | null
          prayer_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_avatar?: string | null
          author_name?: string | null
          content: string
          created_at?: string
          id?: string
          is_hidden?: boolean
          parent_id?: string | null
          prayer_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          author_avatar?: string | null
          author_name?: string | null
          content?: string
          created_at?: string
          id?: string
          is_hidden?: boolean
          parent_id?: string | null
          prayer_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prayer_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "prayer_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prayer_comments_prayer_id_fkey"
            columns: ["prayer_id"]
            isOneToOne: false
            referencedRelation: "prayers"
            referencedColumns: ["id"]
          },
        ]
      }
      prayer_reactions: {
        Row: {
          created_at: string
          id: string
          prayer_id: string
          reaction: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          prayer_id: string
          reaction: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          prayer_id?: string
          reaction?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prayer_reactions_prayer_id_fkey"
            columns: ["prayer_id"]
            isOneToOne: false
            referencedRelation: "prayers"
            referencedColumns: ["id"]
          },
        ]
      }
      prayers: {
        Row: {
          amen_count: number
          answered_at: string | null
          author_avatar: string | null
          author_name: string | null
          comment_count: number
          content: string
          created_at: string
          encouraged_count: number
          id: string
          is_anonymous: boolean
          is_answered: boolean
          praying_count: number
          theme: string | null
          title: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amen_count?: number
          answered_at?: string | null
          author_avatar?: string | null
          author_name?: string | null
          comment_count?: number
          content: string
          created_at?: string
          encouraged_count?: number
          id?: string
          is_anonymous?: boolean
          is_answered?: boolean
          praying_count?: number
          theme?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amen_count?: number
          answered_at?: string | null
          author_avatar?: string | null
          author_name?: string | null
          comment_count?: number
          content?: string
          created_at?: string
          encouraged_count?: number
          id?: string
          is_anonymous?: boolean
          is_answered?: boolean
          praying_count?: number
          theme?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          banner_url: string | null
          created_at: string
          follower_count: number
          following_count: number
          gender: string | null
          id: string
          invite_code: string | null
          name: string | null
          updated_at: string
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          banner_url?: string | null
          created_at?: string
          follower_count?: number
          following_count?: number
          gender?: string | null
          id?: string
          invite_code?: string | null
          name?: string | null
          updated_at?: string
          user_id: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          banner_url?: string | null
          created_at?: string
          follower_count?: number
          following_count?: number
          gender?: string | null
          id?: string
          invite_code?: string | null
          name?: string | null
          updated_at?: string
          user_id?: string
          username?: string | null
        }
        Relationships: []
      }
      push_tokens: {
        Row: {
          created_at: string
          device_info: Json | null
          id: string
          platform: string
          token: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_info?: Json | null
          id?: string
          platform: string
          token: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          device_info?: Json | null
          id?: string
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      reels: {
        Row: {
          author_name: string | null
          created_at: string
          description: string | null
          id: string
          like_count: number
          thumbnail_url: string | null
          title: string
          updated_at: string
          user_id: string
          video_url: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          created_at?: string
          description?: string | null
          id?: string
          like_count?: number
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          user_id: string
          video_url: string
          view_count?: number
        }
        Update: {
          author_name?: string | null
          created_at?: string
          description?: string | null
          id?: string
          like_count?: number
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          video_url?: string
          view_count?: number
        }
        Relationships: []
      }
      room_requests: {
        Row: {
          approved_group_id: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          rationale: string | null
          requester_id: string
          reviewed_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          approved_group_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          rationale?: string | null
          requester_id: string
          reviewed_at?: string | null
          status?: string
        }
        Update: {
          approved_group_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          rationale?: string | null
          requester_id?: string
          reviewed_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_requests_approved_group_id_fkey"
            columns: ["approved_group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      salvation_acceptances: {
        Row: {
          accepted_at: string
          created_at: string
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          created_at?: string
          id?: string
          user_id?: string | null
        }
        Update: {
          accepted_at?: string
          created_at?: string
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      saved_stories: {
        Row: {
          id: string
          saved_at: string
          story_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          saved_at?: string
          story_id: string
          user_id: string
        }
        Update: {
          id?: string
          saved_at?: string
          story_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_stories_story_id_fkey"
            columns: ["story_id"]
            isOneToOne: false
            referencedRelation: "daily_wisdom_stories"
            referencedColumns: ["id"]
          },
        ]
      }
      sermon_drafts: {
        Row: {
          ai_feedback: string | null
          ai_rewrite: string | null
          assembled_text: string | null
          created_at: string
          id: string
          scripture_ref: string | null
          step_1: string | null
          step_10: string | null
          step_2: string | null
          step_3: string | null
          step_4: string | null
          step_5: string | null
          step_6: string | null
          step_7: string | null
          step_8: string | null
          step_9: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_feedback?: string | null
          ai_rewrite?: string | null
          assembled_text?: string | null
          created_at?: string
          id?: string
          scripture_ref?: string | null
          step_1?: string | null
          step_10?: string | null
          step_2?: string | null
          step_3?: string | null
          step_4?: string | null
          step_5?: string | null
          step_6?: string | null
          step_7?: string | null
          step_8?: string | null
          step_9?: string | null
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_feedback?: string | null
          ai_rewrite?: string | null
          assembled_text?: string | null
          created_at?: string
          id?: string
          scripture_ref?: string | null
          step_1?: string | null
          step_10?: string | null
          step_2?: string | null
          step_3?: string | null
          step_4?: string | null
          step_5?: string | null
          step_6?: string | null
          step_7?: string | null
          step_8?: string | null
          step_9?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      shared_content: {
        Row: {
          content: string
          context: string | null
          created_at: string | null
          id: string
          share_token: string
          user_id: string
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          content: string
          context?: string | null
          created_at?: string | null
          id?: string
          share_token?: string
          user_id: string
          view_count?: number | null
        }
        Update: {
          content?: string
          context?: string | null
          created_at?: string | null
          id?: string
          share_token?: string
          user_id?: string
          view_count?: number | null
        }
        Relationships: []
      }
      sponsorships: {
        Row: {
          amount_cents: number
          created_at: string
          duration_days: number
          ends_at: string | null
          id: string
          revenuecat_product_id: string | null
          revenuecat_transaction_id: string | null
          sponsor_name: string | null
          sponsor_url: string | null
          sponsor_user_id: string
          starts_at: string | null
          status: string
          stripe_checkout_session_id: string | null
          stripe_payment_intent_id: string | null
          target_id: string
          target_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          duration_days: number
          ends_at?: string | null
          id?: string
          revenuecat_product_id?: string | null
          revenuecat_transaction_id?: string | null
          sponsor_name?: string | null
          sponsor_url?: string | null
          sponsor_user_id: string
          starts_at?: string | null
          status?: string
          stripe_checkout_session_id?: string | null
          stripe_payment_intent_id?: string | null
          target_id: string
          target_type: string
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          duration_days?: number
          ends_at?: string | null
          id?: string
          revenuecat_product_id?: string | null
          revenuecat_transaction_id?: string | null
          sponsor_name?: string | null
          sponsor_url?: string | null
          sponsor_user_id?: string
          starts_at?: string | null
          status?: string
          stripe_checkout_session_id?: string | null
          stripe_payment_intent_id?: string | null
          target_id?: string
          target_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      teachings: {
        Row: {
          author_name: string
          created_at: string
          description: string | null
          duration_seconds: number | null
          id: string
          is_sponsored: boolean
          sponsored_until: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          user_id: string | null
          video_url: string | null
          view_count: number
        }
        ComputedFields: never
        Insert: {
          author_name: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          id?: string
          is_sponsored?: boolean
          sponsored_until?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          user_id?: string | null
          video_url?: string | null
          view_count?: number
        }
        Update: {
          author_name?: string
          created_at?: string
          description?: string | null
          duration_seconds?: number | null
          id?: string
          is_sponsored?: boolean
          sponsored_until?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          user_id?: string | null
          video_url?: string | null
          view_count?: number
        }
        Relationships: []
      }
      testimonies: {
        Row: {
          author_name: string | null
          content: string
          created_at: string
          id: string
          is_anonymous: boolean
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          content: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          author_name?: string | null
          content?: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      transcription_usage: {
        Row: {
          created_at: string
          daily_minutes: number
          day_bucket: string
          id: string
          month_bucket: string
          monthly_minutes: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          daily_minutes?: number
          day_bucket?: string
          id?: string
          month_bucket?: string
          monthly_minutes?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          daily_minutes?: number
          day_bucket?: string
          id?: string
          month_bucket?: string
          monthly_minutes?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_devotional_comment_reactions: {
        Row: {
          comment_id: string
          created_at: string
          id: string
          reaction: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          id?: string
          reaction: string
          user_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          id?: string
          reaction?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_devotional_comment_reactions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "user_devotional_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      user_devotional_comments: {
        Row: {
          amen_count: number
          author_id: string
          body: string
          created_at: string
          devotional_id: string
          encouraged_count: number
          id: string
          insight_count: number
          parent_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amen_count?: number
          author_id: string
          body: string
          created_at?: string
          devotional_id: string
          encouraged_count?: number
          id?: string
          insight_count?: number
          parent_id?: string | null
          updated_at?: string
        }
        Update: {
          amen_count?: number
          author_id?: string
          body?: string
          created_at?: string
          devotional_id?: string
          encouraged_count?: number
          id?: string
          insight_count?: number
          parent_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_devotional_comments_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "user_devotionals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_devotional_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "user_devotional_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      user_devotional_saves: {
        Row: {
          created_at: string
          devotional_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          devotional_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          devotional_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_devotional_saves_devotional_id_fkey"
            columns: ["devotional_id"]
            isOneToOne: false
            referencedRelation: "user_devotionals"
            referencedColumns: ["id"]
          },
        ]
      }
      user_devotionals: {
        Row: {
          amen_count: number
          appeal_count: number
          appealed_at: string | null
          author_id: string
          comment_count: number
          created_at: string
          featured_count: number
          id: string
          language: string
          last_featured_at: string | null
          moderation_feedback: Json | null
          moderation_score: number | null
          prayer: string
          read_count: number
          reflection: string
          save_count: number
          scripture_ref: string
          scripture_text: string | null
          status: string
          tags: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amen_count?: number
          appeal_count?: number
          appealed_at?: string | null
          author_id: string
          comment_count?: number
          created_at?: string
          featured_count?: number
          id?: string
          language?: string
          last_featured_at?: string | null
          moderation_feedback?: Json | null
          moderation_score?: number | null
          prayer: string
          read_count?: number
          reflection: string
          save_count?: number
          scripture_ref: string
          scripture_text?: string | null
          status?: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          amen_count?: number
          appeal_count?: number
          appealed_at?: string | null
          author_id?: string
          comment_count?: number
          created_at?: string
          featured_count?: number
          id?: string
          language?: string
          last_featured_at?: string | null
          moderation_feedback?: Json | null
          moderation_score?: number | null
          prayer?: string
          read_count?: number
          reflection?: string
          save_count?: number
          scripture_ref?: string
          scripture_text?: string | null
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_message_usage: {
        Row: {
          created_at: string
          id: string
          last_reset_at: string
          message_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_reset_at?: string
          message_count?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_reset_at?: string
          message_count?: number
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_story_views: {
        Row: {
          id: string
          story_id: string
          user_id: string
          viewed_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          story_id: string
          user_id: string
          viewed_at?: string
        }
        Update: {
          id?: string
          story_id?: string
          user_id?: string
          viewed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_story_views_story_id_fkey"
            columns: ["story_id"]
            isOneToOne: false
            referencedRelation: "daily_wisdom_stories"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      check_and_increment_discernment_usage: {
        Args: { p_feature: string; p_user_id: string }
        Returns: {
          allowed: boolean
          monthly_limit: number
          remaining: number
          tier: string
        }[]
      }
      check_and_increment_message_count: {
        Args: { p_user_id: string }
        Returns: {
          allowed: boolean
          daily_limit: number
          remaining: number
          tier: string
        }[]
      }
      check_and_increment_transcription_minutes: {
        Args: { p_minutes: number; p_user_id: string }
        Returns: {
          allowed: boolean
          daily_limit: number
          daily_remaining: number
          monthly_limit: number
          monthly_remaining: number
          tier: string
        }[]
      }
      check_sermon_draft_quota: {
        Args: { p_user_id: string }
        Returns: {
          allowed: boolean
          monthly_limit: number
          remaining: number
          tier: string
        }[]
      }
      claim_invite: { Args: { p_code: string }; Returns: Json }
      generate_invite_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_daily_message_limit: { Args: { p_user_id: string }; Returns: number }
      get_user_tier: { Args: { p_user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff_email: { Args: { p_user_id: string }; Returns: boolean }
      join_church_by_code: { Args: { p_code: string }; Returns: Json }
      pick_daily_devotional: { Args: { p_date?: string }; Returns: string }
      remove_friendship: { Args: { p_target: string }; Returns: Json }
      respond_friend_request: {
        Args: { p_accept: boolean; p_friendship_id: string }
        Returns: Json
      }
      send_friend_request: { Args: { p_target: string }; Returns: Json }
      submit_user_devotional: {
        Args: {
          p_language: string
          p_prayer: string
          p_reflection: string
          p_scripture_ref: string
          p_scripture_text: string
          p_tags: string[]
          p_title: string
        }
        Returns: {
          allowed: boolean
          daily_limit: number
          error: string
          id: string
          remaining: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "moderator"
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
    Enums: {
      app_role: ["admin", "moderator"],
    },
  },
} as const
