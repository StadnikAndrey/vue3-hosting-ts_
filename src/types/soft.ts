export interface SoftItem {
    id: number;
    type: string;
    name: string;
    ico?: string;
    info_url: string;
    price_title: string;
    price: number;
    price12m: number;
    currency_id: number;
    currency_symbol: string;
    for_os: string[];
    max_links?: string | number;
    info?: string;
    slave_soft?: number[];
    checked: boolean;
}

export type Soft = SoftItem[];