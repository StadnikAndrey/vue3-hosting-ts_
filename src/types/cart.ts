import { type TariffDedicated } from './tariff-dedicated';

export interface TariffDedicatedCart extends TariffDedicated {
    payForYear: boolean;
    totalPriceServer: number;
    totalOrderPrice: number;
}