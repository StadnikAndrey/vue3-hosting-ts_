import { type ServerGenerated } from '@/types/dedicated-generated';
import { type PartRam, type PartDrives } from "@/types/containers";
import { type Oses } from "@/types/oses";
import { type Soft } from "@/types/soft";

export interface TariffDedicated {
    uid: string;
    server: ServerGenerated;
    container: {
        price: number;
    };
    cpu?: {
        cpuMaxNumber: number;
        cpuMinNumber: number;
        cpuInstallNumber: number;
        cpuCanBeInstall: Array<{
            id: number;
            name: string;
            currency_id: number;
            price: number;
            description: string;
            class: "part";
            class_desc: {
                extend: {};
                cells: number;
                category: string;
                params: {
                    model: string;
                };
                interface_type: string;
            },
            dcs: number[];
        }>;
        partId: number;
    };
    ram?: {
        min: number;
        max: number;
        value: number;
        required: number;
        part: PartRam
    },
    drives?: {
        cells: {
            count: number;
            max_parts: number;
            free: number;
        };
        baskets?: number[] | null;
        drivesSlots: {
            price: number;
            total_price: number;
            total_price12: number;
            occup_cells: number;
            canBeInstall: PartDrives[];
            key: number;
            part_id: number | null;
            type: string;
            params: any;
            required: number;
            part_cells: number;
        }[]
    };
    bus?: {
        slots: {
            part_id: null | number;
            boards: {
                driveSlots: {
                    part_id: null | number;
                    drives: PartDrives[];
                    type: string;
                    occup_cells: number;
                    price: number;
                    total_price: number;
                    total_price12: number;
                    key: number;
                }[];
                id: number;
                price: number;
                description: string;
            }[];
            price: number;
            total_price: number;
            total_price12: number;
            selectedBusIndex: null | number;
        }[];
    };
    os: string;
    operatingSystems: Oses;
    ip: {
        price: number;
        price12: number;
        currency: string;
        qt: number;
        total_price: number;
        total_price12: number;
    };
    soft: Soft
}