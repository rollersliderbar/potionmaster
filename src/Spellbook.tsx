import React, { useState, useEffect } from 'react';
import './Spellbook.css';
import { available_spells, Spell } from './spells';



//spelbook


interface SpellbookProps {
    potion_count: number;
    onCastSpell: (spell_id: number, cost: number) => void;  
    onSpellEffect: (spell_id: number, duration?: number) => void;  
}





interface ActiveEffect {
    spell_id: number;
    spell_name: string;
    emoji: string;
    time_remaining: number;
}





const Spellbook: React.FC<SpellbookProps> = ({ potion_count, onCastSpell, onSpellEffect }) => {
    console.log("spellbok component loadd");





    const [spell_cooldowns, setSpellCooldowns] = useState<{ [key: number]: number }>({});
    const [active_effects, setActiveEffects] = useState<ActiveEffect[]>([]);





    
    useEffect(() => {
        const cooldown_interval = setInterval(() => {
            setSpellCooldowns(prev => {
                const updated = { ...prev };
                Object.keys(updated).forEach(spell_id => {
                    if (updated[Number(spell_id)] > 0) {
                        updated[Number(spell_id)] -= 1;
                    } else {
                        delete updated[Number(spell_id)];  
                    }
                });
                return updated;
            });



            
            setActiveEffects(prev => {
                return prev.map(effect => ({
                    ...effect,
                    time_remaining: effect.time_remaining - 1
                })).filter(effect => effect.time_remaining > 0);
            });



        }, 1000);



        return () => clearInterval(cooldown_interval);
    }, []);





    
    const handleSpellCastClick = (spell: Spell) => {
        console.log("attemting to cast spel:", spell.name);





        
        if (potion_count < spell.cost) {
            console.log("not enuf potions bruh, nede", spell.cost, "have", potion_count);
            
            return;
        }





        
        if (spell_cooldowns[spell.id] && spell_cooldowns[spell.id] > 0) {
            console.log("spel on cooldown stil, wait", spell_cooldowns[spell.id], "sec");
            return;
        }





        console.log("CASTING SPEL:", spell.name, "✨✨✨");





        
        onCastSpell(spell.id, spell.cost);



        
        onSpellEffect(spell.id, spell.effect_duration);





        
        setSpellCooldowns(prev => ({
            ...prev,
            [spell.id]: spell.cooldown
        }));
        console.log("spell cooldown startd:", spell.cooldown, "secs");





        
        if (spell.effect_duration) {
            const new_effect: ActiveEffect = {
                spell_id: spell.id,
                spell_name: spell.name,
                emoji: spell.emoji,
                time_remaining: spell.effect_duration
            };
            setActiveEffects(prev => [...prev, new_effect]);
            console.log("active efect added:", spell.name);
        }



    };





    return (
        <div className="spellbook-container">
            <h2>📖 Spellbook 📖</h2>



            <p style={{ textAlign: 'center', fontSize: '0.9em', color: '#95a5a6' }}>
                cast spels using potions
            </p>





            
            {active_effects.length > 0 && (
                <div className="active-effects-container">
                    <h4 style={{ margin: '0 0 10px 0', color: '#2ecc71', fontSize: '0.9em' }}>
                        ⚡ Active Effects:
                    </h4>
                    {active_effects.map((effect, index) => (
                        <div key={`${effect.spell_id}-${index}`} className="active-effect-item">
                            <span className="effect-name">
                                {effect.emoji} {effect.spell_name}
                            </span>
                            <span className="effect-timer">
                                {effect.time_remaining}s
                            </span>
                        </div>
                    ))}
                </div>
            )}





            
            <div className="spells-grid">
                {available_spells.map(spell => {
                    const is_on_cooldown = spell_cooldowns[spell.id] && spell_cooldowns[spell.id] > 0;
                    const cant_afford = potion_count < spell.cost;



                    return (
                        <div
                            key={spell.id}
                            className={`spell-card ${is_on_cooldown ? 'on-cooldown' : ''}`}
                            onClick={() => handleSpellCastClick(spell)}
                            style={{
                                opacity: cant_afford && !is_on_cooldown ? 0.6 : undefined
                            }}
                        >
                            {is_on_cooldown && (
                                <div className="spell-cooldown-timer">
                                    {spell_cooldowns[spell.id]}s
                                </div>
                            )}



                            <span className="spell-emoji">{spell.emoji}</span>
                            <div className="spell-name">{spell.name}</div>
                            <div className="spell-description">{spell.description}</div>
                            <div className="spell-cost">
                                Cost: {spell.cost} 🧪
                            </div>



                            {cant_afford && !is_on_cooldown && (
                                <div style={{ 
                                    fontSize: '0.75em', 
                                    color: '#e74c3c', 
                                    textAlign: 'center',
                                    marginTop: '5px'
                                }}>
                                    need moar potions
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>





            
            <p style={{ fontSize: '10px', color: '#7f8c8d', marginTop: '15px', textAlign: 'center' }}>
                debug: cooldowns activ = {Object.keys(spell_cooldowns).length}
            </p>



        </div>
    );
};





export default Spellbook;
