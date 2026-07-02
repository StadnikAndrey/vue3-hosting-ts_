import dedicatedListJson from '@/assets/data-files/dedicated/dedicated-generated.json';
let dedicatedList: any = dedicatedListJson;

import containersJson from '@/assets/data-files/dedicated/containers.json';
let containers: any = containersJson;

import operatingSystemsJson from '@/assets/data-files/dedicated/oses.json';
let operatingSystems: any = operatingSystemsJson;

import softData from '@/assets/data-files/dedicated/dedicated_soft-generated.json';
let softJson: any = softData;

import { type Soft } from '@/types/soft';
import { type TariffDedicated } from '@/types/tariff-dedicated';
import { type ServerGenerated } from '@/types/dedicated-generated'
import { type Container, type PartRam } from '@/types/containers';

export async function getDedicatedList(): Promise<typeof res> {
    let res = dedicatedList;
    if (res == undefined || res == null) {
        throw new Error("error receiving data from server!");
    }
    return res;
}

export async function getDedicatedItem(id: number): Promise<{ data: TariffDedicated }> {
    let ip_price = 2;
    let ip_price12 = Math.round((ip_price * .9) * 100) / 100;

    let soft: Soft = softJson.map((el: any) => {
        el.checked = false;
        return el;
    });

    const datacenters = {
        'ua': 'Ukraine',
        'nl': 'Netherlands',
        'us': 'USA'
    }
    let tariff_by_id = dedicatedList.find((item: any) => item.id == id);
    if (tariff_by_id == undefined) {
        throw new Error('tariff not found!');
    }
    let tariff: ServerGenerated = tariff_by_id;

    //START: server
    let dcKey: keyof typeof datacenters = tariff.datacenters[0] as keyof typeof datacenters;
    let dcName: string = datacenters[dcKey];
    tariff.dc_name = dcName ?? datacenters.ua;
    //END: server  

    let container: Container | undefined = containers.find((item: any) => item.class == 'container' && item.id == tariff.id);
    if (container == undefined) {
        throw new Error('container not found!');
    }

    // START: cpu
    let cpuInterfaces = container?.class_desc?.categories?.CPU?.interfaces;
    let cpu = null;
    if (cpuInterfaces != undefined) {
        let cpuMaxNumber = cpuInterfaces.length;
        let cpuInstallNumber = cpuInterfaces.reduce((acc, item, index) => {
            if (item.part_id != null) {
                ++acc;
            }
            return acc;
        }, 0);
        let cpuCanBeInstall = cpuInterfaces[0].params.model.reduce((acc: any, nameModel, index) => {
            containers.forEach((el: any) => {
                let isPart = el.class == 'part';
                let isCPU = isPart && el.class_desc.category == 'CPU';
                let matchingModel = isPart && isCPU && el?.class_desc?.params?.model == nameModel;
                let matchingInterfaceType = isPart && isCPU && el.class_desc.interface_type == cpuInterfaces[0].type;
                let matchingAllParams = isPart && isCPU && matchingModel && matchingInterfaceType;
                if (matchingAllParams) {
                    acc.push(el);
                }
            });
            return acc;
        }, []);

        let cpuPartId = null;
        let cpuInterfaceWithPart = cpuInterfaces.find((el) => {
            return el.part_id != null;
        });
        if (cpuInterfaceWithPart == undefined) {
            throw new Error('cpu: cpu not installed!');
        } else {
            let cpuPartInstalled = cpuCanBeInstall.find((item: any) => {
                return item.id == cpuInterfaceWithPart.part_id;
            });
            if (cpuPartInstalled == undefined) {
                throw new Error('cpu: different processors installed!');
            } else {
                cpuPartId = cpuPartInstalled.id;
            }
        }

        cpu = {
            cpuMaxNumber,
            cpuMinNumber: cpuInstallNumber,
            cpuInstallNumber,
            cpuCanBeInstall: structuredClone(cpuCanBeInstall),
            partId: cpuPartId
        }
    }
    //END: cpu   

    //START: RAM            
    let ramInterfaces = container?.class_desc?.categories?.RAM?.interfaces;
    let ram = null;
    if (ramInterfaces != undefined) {
        let ramRequired = ramInterfaces.reduce((acc, currentValue) => {
            if (currentValue.required == 1) {
                ++acc;
            }
            return acc;
        }, 0);
        let ramInstalled: number = ramInterfaces.reduce((accum, currentValue) => {
            if (currentValue.part_id != null) {
                ++accum;
            }
            return accum;
        }, 0);
        let ramSlotWithInstalledRAM = ramInterfaces.find((item) => {
            return item.part_id != null;
        });
        const ramPart: PartRam | undefined = ramSlotWithInstalledRAM && containers.find((item: any) => {
            return item.id == ramSlotWithInstalledRAM.part_id;
        });
        if (ramPart != undefined && ramPart?.class_desc?.params?.capacity != undefined) {
            ram = {
                min: ramPart.class_desc.params.capacity,
                max: ramPart.class_desc.params.capacity * ramInterfaces.length,
                value: ramPart.class_desc.params.capacity * ramInstalled,
                required: ramRequired,
                part: ramPart
            }
        }
    }
    if (ram == null) {
        throw new Error('error generating server RAM data!');
    }
    //END: RAM

    //START: DRIVES
    let drivesInterfaces = structuredClone(container?.class_desc?.categories?.DRIVES?.interfaces);
    let driveCells = container?.class_desc?.cells;
    let drivesBaskets = container?.class_desc?.baskets || null;
    let drives = null;
    if (drivesInterfaces != undefined && Array.isArray(drivesInterfaces) && driveCells != undefined && typeof driveCells == 'object') {
        let drivesSlots = drivesInterfaces.map((slot: any) => {
            slot.price = 0;
            slot.total_price = 0;
            slot.total_price12 = 0;
            slot.occup_cells = 0;
            let canBeInstall = containers.reduce((acc: any, el: any) => {
                let isPart = el.class == 'part';
                let matchType = isPart && el.class_desc.interface_type == slot.type;
                let mathCategory = isPart && el.class_desc.category == "DRIVES";
                let tempDCs = [...el.dcs, ...container.dcs];
                let unicDCs = new Set(tempDCs);
                let matchDcs = isPart && tempDCs.length > unicDCs.size;
                if (isPart && matchType && mathCategory && matchDcs) {
                    el.available = true;
                    acc.push(el);
                }
                return acc;
            }, []);
            if (slot.part_id != null) {
                let slotPart = canBeInstall.find((el: any) => {
                    return el.id == slot.part_id;
                })
                if (slotPart == undefined) {
                    throw new Error('drives: slot part_id not found in canBeInstall!');
                } else {
                    slot.price = slotPart.price;
                    slot.total_price = slotPart.price;
                    slot.total_price12 = Math.round((slotPart.price * .9) * 100) / 100;
                    slot.occup_cells = slotPart.class_desc.cells;
                }
            }
            slot.key = self.crypto.randomUUID();
            slot.canBeInstall = structuredClone(canBeInstall);
            return slot;
        })
        drives = {
            cells: driveCells,
            baskets: drivesBaskets,
            drivesSlots: drivesSlots
        }
    }
    if (drives == null) {
        throw new Error('error generating server DRIVES data!');
    }
    //END: DRIVES

    //START: BUS 
    let busInterfaces = structuredClone(container?.class_desc?.categories?.BUS?.interfaces);
    let bus = null;
    if (busInterfaces != undefined && Array.isArray(busInterfaces) && busInterfaces.length > 0) {
        let busSlotsType = [
            {
                part_id: null,
                boards: [
                    {
                        driveSlots: [
                            {
                                part_id: null,
                                drives: [
                                    {

                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ];
        let busSlots = busInterfaces.map((slot: any) => {
            slot.price = 0;
            slot.total_price = 0;
            slot.total_price12 = 0;
            slot.selectedBusIndex = null;
            let boards = containers.reduce((acc: any, el: any) => {
                let isPart = el.class == 'part';
                let matchType = isPart && el.class_desc.interface_type == slot.type;
                let matchCategory = isPart && el.class_desc.category == "BUS";
                let tempDCs = [...el.dcs, ...container.dcs];
                let unicDCs = new Set(tempDCs);
                let matchDcs = isPart && tempDCs.length > unicDCs.size;
                let matchCapasity = isPart && slot.params.capacity.some((item: any) => item == el.class_desc.params.capacity);
                let mathSize = isPart && slot.params.size.some((item: any) => item == el.class_desc.params.size);
                if (isPart && matchType && matchCategory && matchDcs && matchCapasity && mathSize) {
                    acc.push(el);
                }
                return acc;
            }, []);
            if (slot.part_id != null) {
                let slotPartIndex = boards.findIndex((el: any) => {
                    return el.id == slot.part_id;
                });
                let slotPart = slotPartIndex != undefined && boards[slotPartIndex];
                if (slotPart == undefined) {
                    throw new Error('BUS slot: part_id board not found in boards!');
                } else {
                    slot.price = slotPart.price;
                    slot.total_price = slotPart.price;
                    slot.total_price12 = Math.round((slotPart.price * .9) * 100) / 100;
                    slot.selectedBusIndex = slotPartIndex;
                }
            }
            slot.key = self.crypto.randomUUID();
            slot.boards = structuredClone(boards);
            return slot;
        })

        Array.isArray(busSlots) && busSlots.length > 0 && busSlots.forEach((slotBus) => {
            slotBus.boards.forEach((bus: any) => {
                let driveSlots = bus.class_desc.extend.DRIVES.interfaces.map((busDrivesInterface: any) => {
                    busDrivesInterface.price = 0;
                    busDrivesInterface.total_price = 0;
                    busDrivesInterface.total_price12 = 0;
                    busDrivesInterface.occup_cells = 0;
                    let drives = containers.reduce((acc: any, el: any) => {
                        let isPart = el.class == 'part';
                        let matchType = isPart && el.class_desc.interface_type == busDrivesInterface.type;
                        let mathCategory = isPart && el.class_desc.category == "DRIVES";
                        let tempDCs = [...el.dcs, ...container.dcs];
                        let unicDCs = new Set(tempDCs);
                        let matchDcs = isPart && tempDCs.length > unicDCs.size;
                        if (isPart && matchType && mathCategory && matchDcs) {
                            el.available = true;
                            acc.push(el);
                        }
                        return acc;
                    }, []);
                    if (busDrivesInterface.part_id != null) {
                        let slotPart = drives.find((el: any) => {
                            return el.id == busDrivesInterface.part_id;
                        })
                        if (slotPart == undefined) {
                            throw new Error('bus drives: slot part_id not found in drives!');
                        } else {
                            busDrivesInterface.price = slotPart.price;
                            busDrivesInterface.total_price = slotPart.price;
                            busDrivesInterface.total_price12 = Math.round((slotPart.price * .9) * 100) / 100;
                            busDrivesInterface.occup_cells = slotPart.class_desc.cells;
                        }
                    }
                    busDrivesInterface.key = self.crypto.randomUUID();
                    busDrivesInterface.drives = structuredClone(drives);
                    return busDrivesInterface;
                });
                bus.driveSlots = structuredClone(driveSlots);
            })
        })

        bus = {
            slots: busSlots
        };
    }
    //END: BUS

    let data: TariffDedicated = {
        uid: self.crypto.randomUUID(),
        server: structuredClone(tariff),
        container: { price: container.price },
        // cpu: {},
        // ram: {},
        // drives: {},
        // bus: {},
        os: '-',
        operatingSystems: structuredClone(operatingSystems),
        ip: {
            price: ip_price,
            price12: ip_price12,
            currency: '$',
            qt: 0,
            total_price: 0,
            total_price12: 0
        },
        soft: structuredClone(soft)
    }
    cpu && (data.cpu = cpu);
    ram && (data.ram = ram);
    drives && (data.drives = drives);
    bus && (data.bus = bus);

    let response = {
        data
    }

    return response;
}

async function sleep(ms: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, ms));
}