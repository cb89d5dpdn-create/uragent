export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string
          name: string
          owner_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          owner_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          owner_id?: string | null
          updated_at?: string
        }
      }
      organization_members: {
        Row: {
          id: string
          organization_id: string
          user_id: string
          role: 'owner' | 'member' | 'viewer' | 'tenant' | 'vendor'
          created_at: string
        }
        Insert: {
          id?: string
          organization_id: string
          user_id: string
          role?: 'owner' | 'member' | 'viewer' | 'tenant' | 'vendor'
          created_at?: string
        }
        Update: {
          role?: 'owner' | 'member' | 'viewer' | 'tenant' | 'vendor'
        }
      }
      properties: {
        Row: {
          id: string
          organization_id: string
          address: string
          suburb: string | null
          state: string | null
          postcode: string | null
          property_type: string | null
          bedrooms: number | null
          bathrooms: number | null
          parking: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          organization_id: string
          address: string
          suburb?: string | null
          state?: string | null
          postcode?: string | null
          property_type?: string | null
          bedrooms?: number | null
          bathrooms?: number | null
          parking?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          address?: string
          suburb?: string | null
          state?: string | null
          postcode?: string | null
          property_type?: string | null
          bedrooms?: number | null
          bathrooms?: number | null
          parking?: number | null
          updated_at?: string
        }
      }
      leases: {
        Row: {
          id: string
          property_id: string
          organization_id: string
          tenant_name: string | null
          tenant_email: string | null
          tenant_phone: string | null
          start_date: string | null
          end_date: string | null
          rent_amount: number | null
          rent_frequency: string | null
          status: 'active' | 'expired' | 'terminated' | 'pending' | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          property_id: string
          organization_id: string
          tenant_name?: string | null
          tenant_email?: string | null
          tenant_phone?: string | null
          start_date?: string | null
          end_date?: string | null
          rent_amount?: number | null
          rent_frequency?: string | null
          status?: 'active' | 'expired' | 'terminated' | 'pending' | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          tenant_name?: string | null
          tenant_email?: string | null
          tenant_phone?: string | null
          start_date?: string | null
          end_date?: string | null
          rent_amount?: number | null
          rent_frequency?: string | null
          status?: 'active' | 'expired' | 'terminated' | 'pending' | null
          updated_at?: string
        }
      }
      maintenance_requests: {
        Row: {
          id: string
          property_id: string
          organization_id: string
          title: string
          description: string | null
          priority: 'low' | 'medium' | 'high' | 'urgent' | null
          status: 'open' | 'in_progress' | 'completed' | 'cancelled' | null
          reported_by: string | null
          assigned_to: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          property_id: string
          organization_id: string
          title: string
          description?: string | null
          priority?: 'low' | 'medium' | 'high' | 'urgent' | null
          status?: 'open' | 'in_progress' | 'completed' | 'cancelled' | null
          reported_by?: string | null
          assigned_to?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          description?: string | null
          priority?: 'low' | 'medium' | 'high' | 'urgent' | null
          status?: 'open' | 'in_progress' | 'completed' | 'cancelled' | null
          assigned_to?: string | null
          updated_at?: string
        }
      }
      bills: {
        Row: {
          id: string
          property_id: string
          organization_id: string
          title: string
          amount: number
          due_date: string | null
          paid_date: string | null
          status: 'pending' | 'paid' | 'overdue' | null
          category: string | null
          created_at: string
        }
        Insert: {
          id?: string
          property_id: string
          organization_id: string
          title: string
          amount: number
          due_date?: string | null
          paid_date?: string | null
          status?: 'pending' | 'paid' | 'overdue' | null
          category?: string | null
          created_at?: string
        }
        Update: {
          title?: string
          amount?: number
          due_date?: string | null
          paid_date?: string | null
          status?: 'pending' | 'paid' | 'overdue' | null
          category?: string | null
        }
      }
      ledger_entries: {
        Row: {
          id: string
          property_id: string
          organization_id: string
          type: 'rent' | 'expense' | 'deposit' | 'refund' | string
          amount: number
          description: string | null
          date: string
          created_at: string
        }
        Insert: {
          id?: string
          property_id: string
          organization_id: string
          type: string
          amount: number
          description?: string | null
          date: string
          created_at?: string
        }
        Update: {
          type?: string
          amount?: number
          description?: string | null
          date?: string
        }
      }
      wallets: {
        Row: {
          id: string
          property_id: string
          organization_id: string
          balance: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          property_id: string
          organization_id: string
          balance?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          balance?: number
          updated_at?: string
        }
      }
      documents: {
        Row: {
          id: string
          property_id: string | null
          organization_id: string
          name: string
          type: string | null
          storage_path: string | null
          created_at: string
        }
        Insert: {
          id?: string
          property_id?: string | null
          organization_id: string
          name: string
          type?: string | null
          storage_path?: string | null
          created_at?: string
        }
        Update: {
          name?: string
          type?: string | null
          storage_path?: string | null
        }
      }
      profiles: {
        Row: {
          id: string
          full_name: string | null
          email: string | null
          phone: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          email?: string | null
          phone?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          full_name?: string | null
          email?: string | null
          phone?: string | null
          avatar_url?: string | null
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_organizations: {
        Args: { user_id: string }
        Returns: { organization_id: string; role: string }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']

export type InsertTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert']

export type UpdateTables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update']

// Convenience types
export type Organization = Tables<'organizations'>
export type Property = Tables<'properties'>
export type Lease = Tables<'leases'>
export type MaintenanceRequest = Tables<'maintenance_requests'>
export type Bill = Tables<'bills'>
export type LedgerEntry = Tables<'ledger_entries'>
export type Wallet = Tables<'wallets'>
export type Document = Tables<'documents'>
export type Profile = Tables<'profiles'>
