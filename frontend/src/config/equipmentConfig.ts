export const MACHINES = [
    // Port Machines
    { id: 'CN01', name: 'Export Loader CN01', type: 'loader', location: 'Port', capacity: 8000, target: 6000 },
    { id: 'DN10', name: 'Import Unloader DN10', type: 'unloader', location: 'Port', capacity: 3500, target: 1500 },
    { id: 'DN11', name: 'Import Unloader DN11', type: 'unloader', location: 'Port', capacity: 3500, target: 1500 },
    { id: 'DN12', name: 'Import Unloader DN12', type: 'unloader', location: 'Port', capacity: 3500, target: 1500 },

    // Yard Machines
    { id: 'ER01', name: 'Stacker Reclaimer ER01', type: 'stacker_reclaimer', location: 'Yard', capacity: 4000 },
    { id: 'ER02', name: 'Stacker Reclaimer ER02', type: 'stacker_reclaimer', location: 'Yard', capacity: 4000 },
    { id: 'ER04', name: 'Stacker Reclaimer ER04', type: 'stacker_reclaimer', location: 'Yard', capacity: 4000 },
    { id: 'RC05', name: 'Reclaimer RC05', type: 'reclaimer', location: 'Yard', capacity: 4000 },
    { id: 'EP03', name: 'Stacker EP03', type: 'stacker', location: 'Yard', capacity: 4000 },
];

export const CONVEYORS = [
    'TR06', 'TR04', 'TR07', 'TR10', 'TR11', 'TR12', 'TR55', 'TR13', 'TR08', 'TR01', 'TR22', 'TR23', 'TR09', 'TR05'
];

export const OPERATIONS = {
    import: { max: 10500, target: 4500 }, // 3 * 3500
    blending: { max: 10500, target: 8000 },
    export: { max: 8000, target: 6000 }
};

export const ROUTES = [
    {
        id: 'import_route',
        name: 'Import Route',
        description: 'DN10/11/12 -> EP03',
        path: ['DN10', 'DN11', 'DN12', 'TR10', 'TR11', 'TR12', 'TR55', 'TR13', 'TR08', 'EP03']
    },
    {
        id: 'blending_route',
        name: 'Blending Route',
        description: 'ER02/RC05 -> ER04/ER01',
        path: ['ER02', 'RC05', 'TR09', 'TR05', 'TR04', 'ER04']
    },
    {
        id: 'export_route',
        name: 'Export Route',
        description: 'Yard -> CN01',
        path: ['ER01', 'ER02', 'RC05', 'TR06', 'TR04', 'TR07', 'TR10', 'TR11', 'TR22', 'TR23', 'TR01', 'CN01']
    }
];
