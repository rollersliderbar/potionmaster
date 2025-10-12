// FEATURE:  spellbook data - all the spells n their stats
// keeps spell info separate so we can add more spells l8r




export interface Spell  {
    id: number;
    name: string;
    emoji: string;
    cost: number;  // potion cost to cast
    description: string;
    effect_duration?: number;  // in seconds, if its a buff spell
    cooldown: number;  
}





// spell list - start with 3 basic spells
export const available_spells: Spell[] = [
    {
        id: 1,
        name: 'Auto Brew',
        emoji: '✨',
        cost: 10,
        description: 'brews 1 potion every 2 seconds for 10 sec',
        effect_duration: 10,
        cooldown: 15
    },
    {
        id: 2,
        name: 'Ingredient Magnet',
        emoji: '🧲',
        cost: 15,
        description: 'auto catches ingredients for 8 seconds lol',
        effect_duration: 8,
        cooldown: 20
    },
    {
        id: 3,
        name: 'Potion Burst',
        emoji: '💥',
        cost: 5,
        description: 'instant +3 potions boom',
        cooldown: 5
    },
    {
        id: 4,
        name: 'Lucky Charm',
        emoji: '🍀',
        cost: 20,
        description: 'ingredients worth 2x potions for 12 sec',
        effect_duration: 12,
        cooldown: 25
    }
];