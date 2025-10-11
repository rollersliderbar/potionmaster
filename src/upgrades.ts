// upgrades data - permanent upgrades u can buy with potions




export interface Upgrade {
    id: number;
    name: string;
    emoji: string;
    cost: number;  
    bonus: number;  
    description: string;
    tier: number;  
}





// upgrade list - cauldron improvements
export const available_upgrades: Upgrade[] = [
    {
        id: 1,
        name: 'Better Cauldron',
        emoji: '🍲',
        cost: 20,
        bonus: 1,
        description: '+1 potion per brew',
        tier: 1
    },
    {
        id: 2,
        name: 'Magic Stirring Rod',
        emoji: '🥄',
        cost: 50,
        bonus: 2,
        description: '+2 potions per brew',
        tier: 2
    },
    {
        id: 3,
        name: 'Ancient Recipe Book',
        emoji: '📚',
        cost: 100,
        bonus: 3,
        description: '+3 potions per brew',
        tier: 3
    },
    {
        id: 4,
        name: 'Dragon Fire Cauldron',
        emoji: '🐉',
        cost: 200,
        bonus: 5,
        description: '+5 potions per brew (legendary)',
        tier: 4
    }
];





// helper to get upgrade by id
export const getUpgradeById = (upgrade_id: number): Upgrade | undefined => {
    return available_upgrades.find(upgrade => upgrade.id === upgrade_id);
};