// FEATURE:  spellbook data - all the spells n their stats
// keeps spell info separate so we can add more spells l8r




export interface Spell  {
    id: number;
    name: string;
    emoji: string;
    cost: number;  // potion cost to cast
    description: string;
    effect_duration?: number;  // in seconds, if its a buff spell
    cooldown: number;  // seconds before can cast again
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
    }
];





// helper func to get spell by id
export const getSpellById = (spell_id: number): Spell | undefined => {
    return available_spells.find(spell => spell.id === spell_id);
};
