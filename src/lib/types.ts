export type SiteContentMap = Record<string, string>;

export interface MenuCategory {
  id: string;
  name_en: string;
  name_es: string | null;
  sort_order: number;
  visible: boolean;
}

export interface MenuItem {
  id: string;
  category_id: string | null;
  name_en: string;
  name_es: string | null;
  description_en: string | null;
  description_es: string | null;
  price_cents: number;
  image_url: string | null;
  dietary_tags: string[] | null;
  visible: boolean;
  sort_order: number;
}

export interface HoursRow {
  id: string;
  day_of_week: number | null;
  override_date: string | null;
  open_time: string | null;
  close_time: string | null;
  is_closed: boolean;
  notes: string | null;
}

export interface ReservationInput {
  diner_name: string;
  diner_email: string | null;
  diner_phone: string | null;
  party_size: number;
  reservation_date: string;
  reservation_time: string;
  notes: string | null;
}

export type Lang = "en" | "es";
