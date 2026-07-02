export interface ServerGenerated {
    id: number;
    name: string;
    price: number;
    type: number;
    description: string;
    dcs: string[];
    class: string;
    price12m: number;
    currency_symbol: string;
    datacenters: string[];
    sticker_class: string;
    CPU: string;
    RAM: string;
    HDD: string;
    cores: string;
    sticker: string;
    container: boolean;
    comment: string;
    port: string;
    traffic: string;
    dc_name?: string;
}

export type DedicatedGenerated = ServerGenerated[];