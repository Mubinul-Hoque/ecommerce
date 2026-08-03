export interface UserAddress {
  id: number;
  user_id: number;
  title: string;
  recipient_name: string;
  phone: string;
  address_line: string;
  city: string;
  district?: string;
  postal_code?: string;
  is_default: boolean | number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  status: "active" | "inactive" | "banned";
  roles?: string[];
  permissions?: string[];
  addresses?: UserAddress[];
  created_at?: string;
}
