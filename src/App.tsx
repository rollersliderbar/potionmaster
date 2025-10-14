import React, { useEffect, useState } from 'react';
import './App.css';
import WizardSetup from './WizardSetup';
import PotionBrewing from './PotionBrewing';
import IngredientCatcher from './IngredientCatcher';
import Toast from './Toast';


//unlock system


interface Unlock {
    id: string;
    name: string;
    description: string;
    emoji: string;
    unlockAt: number;
    bonus?: string;
}





const UNLOCKS: Unlock[] = [



    
    
    { id: 'catch_speed', name: 'Quick Hands', description: 'Ingredients fall faster!', emoji: '⚡', unlockAt: 5, bonus: 'catch_speed' },
    
    
    { id: 'rare_drops', name: 'Lucky Stars', description: 'Rare ingredients appear more!', emoji: '🌟', unlockAt: 10, bonus: 'rare_ingredients' },
   
   
    { id: 'double_catch', name: 'Double Vision', description: 'Catch 2 ingredients at once!', emoji: '👁️', unlockAt: 20, bonus: 'double_catch' },
    
    
    { id: 'magic_aura', name: 'Magic Aura', description: 'Brewing costs 25% less!', emoji: '✨', unlockAt: 30, bonus: 'reduced_cost' },
    
    
    
    { id: 'master_brewer', name: 'Master Brewer', description: 'Unlock legendary recipes!', emoji: '🏆', unlockAt: 50, bonus: 'legendary_recipes' },
];

// leaderboard stuff  
interface LeaderboardEntry {
    name: string;
    potions: number;
    ingredients: number; 
    

    timestamp: number;
}

// daily quest system



interface DailyQuest {
    id: string;
    description: string;
    emoji: string;
    target: number;
    current: number;
    reward: string;
    completed: boolean;
}







// power-up system




interface PowerUp {
    id: string;
    name: string;
    emoji: string;
    duration: number;
    active: boolean;
    endsAt?: number;
}










const App: React.FC = () => {
    console.log("App component loaded - potion master initialized")













    
    


    const [wizard_name, setWizardName] = useState(() => {














        // Load saved wizard name from localStorage

        const saved_name = localStorage.getItem('wizard_name');
        console.log("loaded wizard name from storage:", saved_name);







        return saved_name || '';






    });







    const [potion_count, setPotionCount] = useState(() => {






        const saved = localStorage.getItem('potion_count');


        return saved ? parseInt(saved) : 0;

    });




    const [lab_loaded, setLabLoaded] = useState(false);



    const [potions_in_inventory, setPotionsInInventory] = useState(0); 
    






    // stats tracking n stuff
    const [total_ingredients_caught, setTotalIngredientsCaught] = useState(() => {
        const saved = localStorage.getItem('total_ingredients_caught');
        return saved ? parseInt(saved) : 0;
    });






    const [session_start] = useState(Date.now());
    const [best_streak, setBestStreak] = useState(() => {
        const saved = localStorage.getItem('best_streak');
        return saved ? parseInt(saved) : 0;
    });







    const [current_streak, setCurrentStreak] = useState(0);
    const [combo_multiplier, setComboMultiplier] = useState(1);







    // difficulty scalig







    const [difficulty_level, setDifficultyLevel] = useState(1);
    const [catch_speed_bonus, setCatchSpeedBonus] = useState(0);








    // unlock features





    const [unlocked_features, setUnlockedFeatures] = useState<Set<string>>(new Set());
    const [magic_power, setMagicPower] = useState(0);



    const [show_unlock_modal, setShowUnlockModal] = useState(false);
    const [latest_unlock, setLatestUnlock] = useState<Unlock | null>(null);








    // powerps




    const [active_powerups, setActivePowerups] = useState<PowerUp[]>([]);
    const [frenzy_mode, setFrenzyMode] = useState(false);










    // leaderboard











    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [show_leaderboard, setShowLeaderboard] = useState(false);










    // visual effect



//sm particle


    const [brew_particles, setBrewParticles] = useState<any[]>([]);
    const [screen_shake, setScreenShake] = useState(false);

// daily quests
             const [daily_quests, setDailyQuests] = useState<DailyQuest[]>([
                   { id: 'brew_5', description: 'Brew 5 potions', emoji: '🧪', target: 5, current: 0, reward: '+10 Magic Power', completed: false },
        { id: 'catch_20', description: 'Catch 20 ingredients', emoji: '🎯', target: 20, current: 0, reward: '+5 of each ingredient', completed: false },
                 { id: 'streak_10', description: 'Get 10 catch streak', emoji: '🔥', target: 10, current: 0, reward: 'Unlock speed boost', completed: false },
    ]);

    // Inventory
    const [ingredient_inventory, setIngredientInventory] = useState<{ [key: string]: number }>(() => {
                     const saved = localStorage.getItem('ingredient_inventory');
                 if (saved) {
            return JSON.parse(saved);
        }
        return {
                  '🍄': 0,
                     '🌿': 0,
                 '⭐': 0,
                     '💧': 0,
        };
    });






    // toast notifs



    const [toast_message, setToastMessage] = useState<string | null>(null);
    const [toast_emoji, setToastEmoji] = useState('✨');
    
    // GitHub star popup





    const [show_star_popup, setShowStarPopup] = useState(false);




    // load leaderboard from localstorage
//dis wa sa bit har





    
    useEffect(() => {
        console.log("loading leaderboard from local storage")
        const saved_leaderboard = localStorage.getItem('potion_leaderboard');
        if (saved_leaderboard) {
            setLeaderboard(JSON.parse(saved_leaderboard));
            console.log("leaderboard loaded:", JSON.parse(saved_leaderboard))
        }






    }, []);

    
    






    useEffect(() => {
        if (wizard_name) {
            localStorage.setItem('wizard_name', wizard_name);
            console.log("wizard name saved to storage:", wizard_name);
        }
    }, [wizard_name]);








    
    


    useEffect(() => {
        localStorage.setItem('potion_count', potion_count.toString());
    }, [potion_count]);





    useEffect(() => {
        localStorage.setItem('total_ingredients_caught', total_ingredients_caught.toString());
    }, [total_ingredients_caught]);






    useEffect(() => {
        localStorage.setItem('best_streak', best_streak.toString());
    }, [best_streak]);








    // Save ingredient inventory
    useEffect(() => {
        localStorage.setItem('ingredient_inventory', JSON.stringify(ingredient_inventory));
    }, [ingredient_inventory]);

    // Mount





    useEffect(() => {
        console.log("app mounted, lab loading...")
        const t = setTimeout(() => setLabLoaded(true), 200);
        return () => clearTimeout(t);
    }, []);







    // difficulty scaling based on progress 




    useEffect(() => {
        const new_difficulty = Math.floor(total_ingredients_caught / 10) + 1;
        setDifficultyLevel(new_difficulty);
        console.log("difficulty level:", new_difficulty)
        
        




        // increase catch speed as u progress
        const speed_bonus = Math.floor(current_streak / 5) * 0.1;
        setCatchSpeedBonus(speed_bonus);









    }, [total_ingredients_caught, current_streak]);

    // combo multiplier 





    useEffect(() => {
        if (current_streak >= 20) setComboMultiplier(4);
        else if (current_streak >= 15) setComboMultiplier(3);
             else if (current_streak >= 10) setComboMultiplier(2.5);
             else if (current_streak >= 5) setComboMultiplier(2);
        else setComboMultiplier(1);





        console.log("combo multiplier:", combo_multiplier, "streak:", current_streak)


    }, [current_streak]);

                     // frenzy mode when streak is high - insane mode lol
                     useEffect(() => {
                             if (current_streak >= 15 && !frenzy_mode) {
                           setFrenzyMode(true);
                           console.log("FRENZY MODE ACTIVATED!!!")
                                setToastMessage('🔥 FRENZY MODE ACTIVATED! 🔥');
                                setToastEmoji('🔥');
        } 



        
        
        else if (current_streak < 15 && frenzy_mode) {
            setFrenzyMode(false);
            console.log("frenzy mode deactivated")
        }





    }, [current_streak, frenzy_mode]);

    // chek for unlocks



    useEffect(() => {
        UNLOCKS.forEach(unlock => {
            if (potion_count >= unlock.unlockAt && !unlocked_features.has(unlock.id)) {
                console.log("NEW UNLOCK!!!", unlock.name)
                setUnlockedFeatures(prev => new Set(prev).add(unlock.id));
                setLatestUnlock(unlock);


                setShowUnlockModal(true);


                setToastMessage(`🎉 Unlocked: ${unlock.name}!`);
                setToastEmoji(unlock.emoji);


                setScreenShake(true);


                setTimeout(() => setScreenShake(false), 500);


                setTimeout(() => setShowUnlockModal(false), 4000);
            }


        });


    }, [potion_count, unlocked_features]);

    // update daily quests
    useEffect(() => {
        setDailyQuests(prev => prev.map(quest => {



            if (quest.id === 'brew_5') {


                const new_current = potion_count;



                const completed = new_current >= quest.target;


                if (completed && !quest.completed) {


                    console.log("quest completed: brew 5 potions!!!")


                    setMagicPower(p => Math.min(100, p + 10));



                    setToastMessage('Quest Complete! +10 Magic Power');


                    setToastEmoji('🎉');
                }
                return { ...quest, current: new_current, completed };
            }
            if (quest.id === 'catch_20') {
                const completed = total_ingredients_caught >= quest.target;
                if (completed && !quest.completed) {
                    console.log("quest completed: catch 20 ingredients!!!")
                    setIngredientInventory(prev => ({
                        '🍄': prev['🍄'] + 5,
                        '🌿': prev['🌿'] + 5,
                        '⭐': prev['⭐'] + 5,


                        '💧': prev['💧'] + 5,
                    }));
                    setToastMessage('Quest Complete! +5 ingredients');


                    setToastEmoji('🎁');


                }
                return { ...quest, current: total_ingredients_caught, completed };
            }
            if (quest.id === 'streak_10') {
                const completed = best_streak >= quest.target;


                if (completed && !quest.completed) {


                    console.log("quest completed: 10 streak!!!")


                    setToastMessage('Quest Complete! Speed boost unlocked!');
                    setToastEmoji('⚡');



                }
                return { ...quest, current: best_streak, completed };
            }
            return quest;
        }));




    }, [potion_count, total_ingredients_caught, best_streak]);



    // power-up timer - counts down
    useEffect(() => {
        const interval = setInterval(() => {
            const now = Date.now();


            setActivePowerups(prev => prev.filter(p => {


                if (p.endsAt && now >= p.endsAt) {

                    console.log("powerup expired:", p.name)


                    setToastMessage(`${p.emoji} ${p.name} expired!`);
                    setToastEmoji(p.emoji);




                    return false;
                }
                return true;
            }));
        }, 1000);
        return () => clearInterval(interval);
    }, []);








    // aujtosave







    useEffect(() => {
        if (wizard_name && total_ingredients_caught > 0 && total_ingredients_caught % 10 === 0) {
            console.log("autosaving to leaderboard at", total_ingredients_caught, "ingredients")
            saveScoreToLeaderboard();
        }

    }, [total_ingredients_caught]);










    useEffect(() => {
        if (total_ingredients_caught === 50 && !localStorage.getItem('star_popup_shown')) {
            setShowStarPopup(true);
            localStorage.setItem('star_popup_shown', 'true');
            console.log("showing star popup!")
        }
    }, [total_ingredients_caught]);












    // ingredient caught handler
    const handleIngredientCaughtWithBonuses = (ingredient: any) => {
        console.log("ingredient caught:", ingredient.emoji)
        
        










        
        
        //calculate amount w
        const base_amount = unlocked_features.has('double_catch') ? 2 : 1;
        const frenzy_bonus = frenzy_mode ? 2 : 1;

        const amount = base_amount * frenzy_bonus * combo_multiplier;
        

        console.log("amount caught:", amount, "base:", base_amount, "frenzy bonus:", frenzy_bonus, "combo:", combo_multiplier)
        
        
        setIngredientInventory((prev) => ({
            ...prev,



            [ingredient.emoji]: Math.floor((prev[ingredient.emoji] || 0) + amount),
        }));
        
        
        

        //increase magic power




        setMagicPower(prev => Math.min(100, prev + 2 * combo_multiplier));
        setTotalIngredientsCaught(prev => prev + 1);




        
        
        
        
        // streak tracking
        setCurrentStreak(prev => {
            const new_streak = prev + 1;

            console.log("streak updated:", new_streak)
            if (new_streak > best_streak) {


                setBestStreak(new_streak);
                console.log("NEW BEST STREAK:", new_streak)
                if (new_streak % 10 === 0) {


                    console.log("milestone streak!!")


                    setToastMessage(`🔥 ${new_streak} STREAK! INSANE!`);
                    setToastEmoji('🔥');

                }
            }
            return new_streak;


        });

        
        
        // show combo if active
        if (combo_multiplier > 1) {


            setToastMessage(`${combo_multiplier}x COMBO!`


            );
            setToastEmoji('⚡');
        }




    };

    // brew potion with recipe handler
    const handleBrewPotionWithVisualEffects = (recipe_ingredients: { [key: string]: number }) => {
        console.log("brew potion called")
        console.log("recipe:", recipe_ingredients)
        
        
        
        let can_brew = true;
        const cost_multiplier = unlocked_features.has('magic_aura') ? 0.75 : 1;
        console.log("cost multiplier:", cost_multiplier)
        
        
        


        
        //check if we have enough ingredients




        for (const [emoji, required] of Object.entries(recipe_ingredients)) {
            const adjusted_cost = Math.ceil(required * cost_multiplier);





            console.log("checking ingredient:", emoji, "required:", adjusted_cost, "have:", ingredient_inventory[emoji] || 0)
            if ((ingredient_inventory[emoji] || 0) < adjusted_cost) {
                can_brew = false;
                console.log("not enough ingredients!")

                break;
            }
        }
        if (!can_brew) return false;


        
        
        //deduct ingrediets
        setIngredientInventory((prev) => {
            const next = { ...prev };


            for (const [emoji, required] of Object.entries(recipe_ingredients)) {
                const adjusted_cost = Math.ceil(required * cost_multiplier);



                next[emoji] = (next[emoji] || 0) - adjusted_cost;
            }
            console.log("ingredients after brew:", next)
            return next;
        });


        
        
        const new_potion_count = potion_count + 1;

        setPotionCount(new_potion_count);
        console.log("potion count:", new_potion_count)




        
        
        
        // give potions to inventory that can be drunk
        setPotionsInInventory(prev => prev + 1);





        console.log("potion added to inventory!")
        
        
        
        
        // visual effects! shake n particles
        setScreenShake(true);


        setTimeout(() => setScreenShake(false), 200);
        
        
        // spawn particles - looks sick
        const particles = Array.from({ length: 10 }, (_, i) => ({




            id: Date.now() + i,
            x: Math.random() * 100,



            y: Math.random() * 100,
            emoji: ['✨', '🌟', '💫', '⭐'][Math.floor(Math.random() * 4)]
        }));
        setBrewParticles(particles);




        setTimeout(() => setBrewParticles([]), 1000);
        
        
        
        //increase magic power
        setMagicPower(prev => Math.min(100, prev + 5));

        
        
        
        // milestone rewards - prob need balance adjustments later lmao
        if (new_potion_count === 1) {
            console.log("first potion brewed!")
            setToastMessage('First potion brewed! ✨');
            setToastEmoji('🎉');
        } 
        
        
        
        else if (new_potion_count % 25 === 0) {


            console.log("LEGENDARY MILESTONE:", new_potion_count)




            setToastMessage(`${new_potion_count} potions! LEGENDARY! 🏆`);

            setToastEmoji('🏆');
            
            
            // give power-up



            activatePowerUpWithTimer('frenzy', 'Ingredient Frenzy', '🔥', 15);
        } 
        
        
        else if (new_potion_count % 10 === 0) {
            console.log("milestone:", new_potion_count)



            setToastMessage(`${new_potion_count} potions! Keep brewing! 🌟`);
            setToastEmoji('🌟');
        }

        return true;




    };

    // pactivation handler
    const activatePowerUpWithTimer = (id: string, name: string, emoji: string, duration: number) => {



        console.log("activating powerup:", name, "duration:", duration)


        
        
        const powerup: PowerUp = {
            id,
            name,
            emoji,
            duration,
            active: true,


            endsAt: Date.now() + duration * 1000
        };


        setActivePowerups(prev => [...prev, powerup]);


        setToastMessage(`${emoji} ${name} activated for ${duration}s!`);
        setToastEmoji(emoji);




    };



    // drink potion 




    const drinkPotionForBonus = () => {
        console.log("drinking potion! potions in inventory:", potions_in_inventory)
        
        

        if (potions_in_inventory <= 0) {
            console.log("no potions to drink")
            return;
        }
        



        
        
        // remove potion 




        setPotionsInInventory(prev => prev - 1);
        
        
        
        // random effect 








        const random_effect = Math.random();






        
        if (random_effect < 0.25) {
            // give ingredients



            const bonus = 15;
            setIngredientInventory(prev => ({
                '🍄': prev['🍄'] + bonus,
                '🌿': prev['🌿'] + bonus,
                '⭐': prev['⭐'] + bonus,
                '💧': prev['💧'] + bonus,
            }));

            console.log("potion gave ingredients! +", bonus)
            setToastMessage(`🧪 Potion drank! +${bonus} of each ingredient!`);
            setToastEmoji('🧪');
        } 
        



        
        else if (random_effect < 0.5) {
            // give magic power


            setMagicPower(prev => Math.min(100, prev + 50));
            console.log("potion gave magic power!")
            setToastMessage('🧪 Potion drank! +50% Magic Power!');
            setToastEmoji('✨');
        } 
        
        
        else if (random_effect < 0.75) {
            // activate temp frenzy



            activatePowerUpWithTimer('potion_frenzy', 'Potion Frenzy', '🔥', 10);
            console.log("potion activated frenzy!")
            setToastMessage('🧪 Potion drank! 10s Frenzy Mode!');
            setToastEmoji('🔥');
        } 
        
        
        else {
            // give streak boost






            setCurrentStreak(prev => prev + 5);
            console.log("potion gave streak boost!")
            setToastMessage('🧪 Potion drank! +5 Streak!');
            setToastEmoji('⚡');
        }
        
        
        
        // visual effect
        setScreenShake(true);

        setTimeout(() => setScreenShake(false), 300);




    };

    // use magic power for instant boost - op af
    const useMagicPowerBurst = () => {


        console.log("magic burst used! magic power:", magic_power)
        
        
        if (magic_power >= 50) {
            setMagicPower(0);
            
            
            
            //give ingredients
            setIngredientInventory(prev => ({
                '🍄': prev['🍄'] + 10,


                '🌿': prev['🌿'] + 10,
                '⭐': prev['⭐'] + 10,

                '💧': prev['��'] + 10,

            }));
            console.log("magic burst: +10 of each ingredient")

            setToastMessage('✨ Magic Burst! +10 of each ingredient!');

            setToastEmoji('💥');

            
            
            
            //shake screen for effect
            setScreenShake(true);


            setTimeout(() => setScreenShake(false), 300);
        }




    };

    // save to leaderboard handler
    const saveScoreToLeaderboard = () => {


        console.log("saving to leaderboard:", wizard_name, potion_count, total_ingredients_caught)
        
        


        if (!wizard_name || total_ingredients_caught === 0) {


            console.log("cant save - no name or no ingredients caught")
            return;
        }


        
        
        const new_entry: LeaderboardEntry = {


            name: wizard_name,


            potions: potion_count,


            ingredients: total_ingredients_caught,

            timestamp: Date.now()
        };

        const updated_leaderboard = [...leaderboard, new_entry]


            .sort((a, b) => b.ingredients - a.ingredients) 
            .slice(0, 10);
//sprted u[p]
        
        
        setLeaderboard(updated_leaderboard);
        localStorage.setItem('potion_leaderboard', JSON.stringify(updated_leaderboard));


        console.log("saved to leaderboard, new leaderboard:", updated_leaderboard)


        setToastMessage('Score saved to leaderboard!');
        setToastEmoji('🏆');




    };

    // reset streak if no catch for a while

    
    useEffect(() => {
        const streak_timeout = setTimeout(() => {
            if (current_streak > 0) {


                console.log("streak lost due to timeout")
                setCurrentStreak(0);


                setToastMessage('Streak lost! 💔');


                setToastEmoji('💔');
            }
        }, 3000);
        return () => clearTimeout(streak_timeout);


    }, [current_streak]);






    const getNextUnlock = () => {
        return UNLOCKS.find(unlock => !unlocked_features.has(unlock.id));
    };

    const next_unlock = getNextUnlock();
    const session_time = Math.floor((Date.now() - session_start) / 1000);







    return (
        <div className={`app-container ${screen_shake ? 'screen-shake' : ''} ${frenzy_mode ? 'frenzy-mode' : ''}`}>
            {/* brew particles visual effect */}
            {brew_particles.map(particle => (

                <div
                    key={particle.id}
                    className="brew-particle"

                    
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,



                    }}
                >
                    {particle.emoji}
                </div>
            ))}






            <div className="header">
                <h1 className="app-title">
                    Potion Master



                </h1>
                <p className="app-subtitle">Catch ingredients, brew magical potions</p>
            </div>



            <div className="content-wrapper">
                <WizardSetup wizard_name={wizard_name} onNameChange={setWizardName} />




                {/* difficulty indicator */}
                {wizard_name && (
                    <div className="difficulty-card">



                        <span className="difficulty-emoji">📊</span>



                        <div className="difficulty-info">


                            <div className="difficulty-label">Difficulty Level</div>

                            
                            <div className="difficulty-value">Level {difficulty_level}</div>
                        </div>
                        {combo_multiplier > 1 && (
                            <div className="combo-badge">
                                {combo_multiplier}x COMBO! 🔥
                            </div>
                        )}
                    </div>
                )}




                {/* power-ups display */}
                {active_powerups.length > 0 && (


                    <div className="powerups-card">
                        <h3 className="powerups-title">⚡ Active Power-Ups</h3>


                        <div className="powerups-list">


                            {active_powerups.map(powerup => {
                                const time_left = powerup.endsAt ? Math.ceil((powerup.endsAt - Date.now()) / 1000) : 0;
                                return (
                                    <div key={powerup.id} className="powerup-item">


                                        <span className="powerup-emoji">{powerup.emoji}</span>


                                        <div className="powerup-info">


                                            <div className="powerup-name">{powerup.name}</div>


                                            <div className="powerup-timer">{time_left}s left</div>

                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Magic Power & Progress Bar */}
                {wizard_name && (
                    <div className="magic-power-card">
                        <div className="magic-power-header">



                            <span className="magic-icon">✨</span>
                            <div className="magic-info">



                                <div className="magic-label">Magic Power</div>
                                <div className="magic-value">{magic_power}%</div>


                            </div>
                            {magic_power >= 50 && (
                                <button className="magic-burst-btn" onClick={useMagicPowerBurst}>
                                    💥 Use (50%)
                                </button>
                            )}
                        </div>
                        <div className="magic-bar-container">
                            <div className="magic-bar" style={{ width: `${magic_power}%` }}></div>
                        </div>
                        <div className="magic-tip">
                            {magic_power >= 50 ? '💥 Magic Burst Available! Click to use!' : 'Brew potions and catch ingredients to increase magic power!'}
                        </div>
                    </div>
                )}




                {/* potion inventory - DRINK POTIONS! */}
                {wizard_name && potions_in_inventory > 0 && (

                    <div className="potion-inventory-card">


                        <div className="potion-inventory-header">



                            <span className="potion-icon">🧪</span>
                            <div className="potion-info">

                                <div className="potion-label">Potions Ready</div>



                                <div className="potion-value">{potions_in_inventory}</div>

                            </div>
                            <button className="drink-potion-btn" onClick={drinkPotionForBonus}>
                                🍺 Drink Potion
                            </button>
                        </div>
                        <div className="potion-tip">
                            Drink potions for random bonuses! 🎲 (ingredients, magic power, frenzy, or streak boost)


                        </div>
                    </div>
                )}

                {/* Stats dashboard */}
                {wizard_name && (
                    <div className="stats-grid">
                        <div className="stat-card">
                            <span className="stat-emoji">⏱️</span>




                            <div className="stat-info">


                                <div className="stat-value">{Math.floor(session_time / 60)}:{(session_time % 60).toString().padStart(2, '0')}</div>
                                <div className="stat-label">Session Time</div>
                            </div>
                        </div>
                    </div>
                )}




                {/* daily quests */}
                {wizard_name && daily_quests.some(q => !q.completed) && (
                    <div className="quests-card">
                        <h3 className="quests-title">📋 Daily Quests</h3>
                        <div className="quests-list">
                            {daily_quests.filter(q => !q.completed).map(quest => (


                                <div key={quest.id} className="quest-item">
                                    <span className="quest-emoji">{quest.emoji}</span>
                                    <div className="quest-info">
                                        <div className="quest-desc">{quest.description}</div>
                                        <div className="quest-progress-bar">
                                            <div 



                                                className="quest-progress-fill"
                                                style={{ width: `${Math.min(100, (quest.current / quest.target) * 100)}%` }}


                                            />
                                        </div>
                                        <div className="quest-details">


                                            <span className="quest-count">{quest.current}/{quest.target}</span>
                                            <span className="quest-reward">{quest.reward}</span>


                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}




                {/* Magic Power & Progress Bar */}
                {wizard_name && (
                    <div className="magic-power-card">
                        <div className="magic-power-header">
                            <span className="magic-icon">✨</span>
                            <div className="magic-info">
                                <div className="magic-label">Magic Power</div>
                                <div className="magic-value">{magic_power}%</div>
                            </div>
                            {magic_power >= 50 && (
                                <button className="magic-burst-btn" onClick={useMagicPowerBurst}>
                                    💥 Use (50%)
                                </button>
                            )}
                        </div>
                        <div className="magic-bar-container">
                            <div className="magic-bar" style={{ width: `${magic_power}%` }}></div>
                        </div>
                        <div className="magic-tip">
                            {magic_power >= 50 ? '💥 Magic Burst Available! Click to use!' : 'Brew potions and catch ingredients to increase magic power!'}
                        </div>
                    </div>
                )}




                {/* leaderboard button n modal */}
                {wizard_name && (
                    <div className="leaderboard-section">
                        <button 
                            className="leaderboard-btn"
                            onClick={() => setShowLeaderboard(!show_leaderboard)}
                        >
                            🏆 {show_leaderboard ? 'Hide' : 'Show'} Leaderboard
                        </button>
                        <button 
                            className="save-score-btn"
                            onClick={saveScoreToLeaderboard}
                        >
                            💾 Save Score
                        </button>
                    </div>
                )}




                {show_leaderboard && (
                    <div className="leaderboard-card">
                        <h3 className="leaderboard-title">🏆 Top Brewers</h3>
                        {leaderboard.length === 0 ? (
                            <p className="leaderboard-empty">No scores yet. Be the first!</p>


                        ) : (
                            <div className="leaderboard-list">
                                {leaderboard.map((entry, idx) => (


                                    <div 
                                        key={idx} 
                                        className={`leaderboard-entry ${entry.name === wizard_name && entry.ingredients === total_ingredients_caught ? 'current-player' : ''}`}
                                    >
                                        <span className="leaderboard-rank">#{idx + 1}</span>


                                        <span className="leaderboard-name">{entry.name}</span>
                                        <span className="leaderboard-score">{entry.ingredients} 🎯</span>
                                        <span className="leaderboard-potions">{entry.potions} 🧪</span>


                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}




                {/* Next Unlock Preview */}
                {wizard_name && next_unlock && (
                    <div className="next-unlock-card">
                        <div className="next-unlock-header">
                            <span className="unlock-icon">🔒</span>


                            <div className="next-unlock-info">
                                <div className="next-unlock-label">Next Unlock</div>
                                <div className="next-unlock-name">{next_unlock.emoji} {next_unlock.name}</div>
                            </div>


                        </div>
                        <div className="next-unlock-description">{next_unlock.description}</div>
                        <div className="unlock-progress">
                            <div className="unlock-progress-text">
                                {potion_count} / {next_unlock.unlockAt} potions
                            </div>



                            <div className="unlock-progress-bar-container">
                                <div 
                                    className="unlock-progress-bar" 
                                    style={{ width: `${Math.min(100, (potion_count / next_unlock.unlockAt) * 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                )}




                {/* Unlocked Features List */}
                {wizard_name && unlocked_features.size > 0 && (
                    <div className="unlocked-features-card">
                        <h3 className="unlocked-features-title">🎉 Active Bonuses</h3>
                        <div className="unlocked-features-grid">


                            {UNLOCKS.filter(u => unlocked_features.has(u.id)).map(unlock => (
                                <div key={unlock.id} className="unlocked-feature-item">
                                    <span className="unlocked-feature-emoji">{unlock.emoji}</span>


                                    <div className="unlocked-feature-info">
                                        <div className="unlocked-feature-name">{unlock.name}</div>

                                        <div className="unlocked-feature-desc">{unlock.description}</div>
                                    </div>
                                </div>

                            ))}
                        </div>
                    </div>
                )}




                {wizard_name && (
                    <div className="main-grid">
                        <PotionBrewing
                            potion_count={potion_count}
                            ingredient_inventory={ingredient_inventory}


                            onBrew={handleBrewPotionWithVisualEffects}
                            unlocked_features={unlocked_features}
                            magic_power={magic_power}
                        />

                        <IngredientCatcher 
                            lab_loaded={lab_loaded} 
                            onCatch={handleIngredientCaughtWithBonuses}
                            catch_speed={unlocked_features.has('catch_speed') || catch_speed_bonus > 0}
                            difficulty_level={difficulty_level}
                            frenzy_mode={frenzy_mode}
                        />
                    </div>
                )}







            </div>

            {/* Unlock Modal */}
            {show_unlock_modal && latest_unlock && (
                <div className="unlock-modal-overlay" onClick={() => setShowUnlockModal(false)}>
                    <div className="unlock-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="unlock-modal-emoji">{latest_unlock.emoji}</div>


                        <h2 className="unlock-modal-title">Unlocked!</h2>
                        <h3 className="unlock-modal-name">{latest_unlock.name}</h3>
                        <p className="unlock-modal-description">{latest_unlock.description}</p>
                        <button className="unlock-modal-close" onClick={() => setShowUnlockModal(false)}>



                            Continue Brewing ✨
                        </button>
                    </div>
                </div>
            )}




            {toast_message && (
                <Toast message={toast_message} emoji={toast_emoji} onClose={() => setToastMessage(null)} />
            )}

            {/* GitHub Star Popup */}
            {show_star_popup && (
                <div className="star-popup-overlay" onClick={() => setShowStarPopup(false)}>
                    <div className="star-popup" onClick={(e) => e.stopPropagation()}>


                        <div className="star-popup-close" onClick={() => setShowStarPopup(false)}>✕</div>
                        <div className="star-popup-emoji">⭐</div>
                        <h2 className="star-popup-title">Enjoying the game?</h2>


                        <p className="star-popup-text">If you're having fun catching ingredients and brewing potions, consider giving us a star on GitHub! It really helps!</p>
                        <a 
                            href="https://github.com/xapqrt/2po" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="star-popup-button"
                            onClick={() => setShowStarPopup(false)}


                        >
                            ⭐ Star on GitHub
                        </a>
                        <button className="star-popup-dismiss" onClick={() => setShowStarPopup(false)}>
                            Maybe later
                        </button>

                        
                    </div>
                </div>
            )}
        </div>
    );
};

export default App;
