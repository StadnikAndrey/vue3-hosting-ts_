export interface Container {
    id: number;
    name: string;
    currency_id: number;
    price: number;
    description: string;
    class: 'container';
    class_desc?: {
        cells?: number | {
            count: number;
            max_parts: number;
            free: number;
        };
        baskets?: number[];
        categories?: {
            BUS?: {
                interfaces: Array<{
                    type: string;
                    params: {
                        size?: string[];
                        capacity?: number[];
                    },
                    required: number;
                    part_id: null | number;
                }>;
            };
            DRIVES: {
                interfaces: Array<{
                    part_id: null | number;
                    required: number;
                    params: {};
                    type: string;
                    part_cells?: number;
                }>;
            };
            CPU?: {
                interfaces: Array<{
                    type: string;
                    part_id: null | number;
                    required: number;
                    params: {
                        model: Array<string> | [];
                    },
                    part_cells?: number;
                }>;
            };
            RAM: {
                interfaces: Array<{
                    type: string;
                    part_id: null | number;
                    params: {
                        units: string;
                        capacity: number[];
                    };
                    required: number;
                    part_cells?: number;
                }>;
                pairing?: number;
            }
        }
    },
    dcs: number[];
}

export interface PartRam {
    id: number;
    name: string;
    currency_id: number;
    price: number;
    description: string;
    class: "part";
    class_desc: {
        extend: {},
        params: {
            capacity: number;
            units: string;
        },
        category: "RAM",
        cells: number;
        interface_type: string;
    },
    dcs: number[];
}

export interface PartDrives {
    id: number;
    name: string;
    currency_id: number;
    price: number;
    description: string;
    class: "part";
    class_desc: {
        extend: {},
        params: {},
        interface_type: string;
        category: "DRIVES";
        cells: number;
    },
    dcs: number[];
    available?: boolean;
}