import React, { useEffect, useState } from 'react';

const ingredients = [
    { emoji: '🍄', name: 'mushroom' },
    { emoji: '🌿', name: 'herb' },
    { emoji: '⭐', name: 'star' },
    { emoji: '💧', name: 'water' },
];

interface IngredientCatcherProps {
    lab_loaded: boolean;
    onCatch: (ingredient: any) => void;
    catch_speed?: boolean;
    difficulty_level?: number;
    frenzy_mode?: boolean;
}

interface FallingIngredient {
    id: number;
    emoji: string;
    name: string;
    left: number;
    animationDuration: number;
}

const IngredientCatcher: React.FC<IngredientCatcherProps> = ({ 
    lab_loaded, 
    onCatch, 
    catch_speed = false,
    difficulty_level = 1,
    frenzy_mode = false
}) => {
    const [falling_ingredients, setFallingIngredients] = useState<FallingIngredient[]>([]);
    const [particle_effects, setParticleEffects] = useState<any[]>([]);

    useEffect(() => {
        if (!lab_loaded) return;

        // UNPREDICTABLE spawn rate - sometimes slow, sometimes FAST af
        const randomness_factor = Math.random();
        let base_spawn_rate = 1800; // Slightly slower for easier catching
        

        // random speed variations
        if (randomness_factor < 0.15) {
            base_spawn_rate = 700; // Made slower
            console.log("SUPER FAST MODE ACTIVATED!")
        } else if (randomness_factor < 0.3) {
            base_spawn_rate = 2800; // Made slower
            console.log("slow mode lol")
        } else if (randomness_factor < 0.5) {
            base_spawn_rate = 1000; // Made slower
        } else {
            base_spawn_rate = 1500; // normal - made slower
        }
        
        
        
        // also factor in difficulty
        
        if (difficulty_level >= 10) base_spawn_rate = Math.max(400, base_spawn_rate * 0.7);
        
        
        else if (difficulty_level >= 7) base_spawn_rate = Math.max(500, base_spawn_rate * 0.8);
        
        else if (difficulty_level >= 5) base_spawn_rate = Math.max(600, base_spawn_rate * 0.85);
        else if (difficulty_level >= 3) base_spawn_rate = base_spawn_rate * 0.9;


        // frenzy mode = EVEN FASTER
        if (frenzy_mode) base_spawn_rate = Math.max(350, base_spawn_rate * 0.5);




        // UNPREDICTABLE fall speed too - each ingredient falls at different speed
        const spawn_interval = setInterval(() => {
            const random_ingredient = ingredients[Math.floor(Math.random() * ingredients.length)];
            
            
            
            // random fall duration for each ingredient - makes it unpredictable
            let fall_duration = 5000; // Increased for easier catching
            const speed_random = Math.random();
            if (speed_random < 0.2) {


                fall_duration = 2500; // SUPER fast ingredient - made slower
            } else if (speed_random < 0.4) {

                fall_duration = 7000; // slow boi - made slower
            } else if (speed_random < 0.6) {


                fall_duration = 4000; // medium fast - made slower
            } else{

                fall_duration = 5500; // normalish - made slower
            }
            
            
            
            // difficulty makes everything faster



            if (difficulty_level >= 10) fall_duration = fall_duration * 0.6;
            else if (difficulty_level >= 7) fall_duration = fall_duration * 0.7;
            else if (difficulty_level >= 5) fall_duration = fall_duration * 0.8;
            else if (difficulty_level >= 3) fall_duration = fall_duration * 0.9;
            

            
            // frenzy mode = fall even FASTER
            if (frenzy_mode) fall_duration = Math.max(1000, fall_duration * 0.5);
            



            
            const new_ingredient: FallingIngredient = {
                id: Date.now() + Math.random(),
                emoji: random_ingredient.emoji,
                name: random_ingredient.name,
                left: Math.random() * 85,
                animationDuration: fall_duration,
            };


            setFallingIngredients((prev) => [...prev, new_ingredient]);

            // auto remove after falling


            setTimeout(() => {
                setFallingIngredients((prev) => prev.filter((ing) => ing.id !== new_ingredient.id));
            }, new_ingredient.animationDuration + 100);
        }, base_spawn_rate);




        return () => clearInterval(spawn_interval);
    }, [lab_loaded, catch_speed, difficulty_level, frenzy_mode]);




    const handleCatch = (ingredient: FallingIngredient) => {
        onCatch(ingredient);
        setFallingIngredients((prev) => prev.filter((ing) => ing.id !== ingredient.id));

        // spawn particles at click position


        const particles = Array.from({ length: 5 }, (_, i) => ({
            id: Date.now() + i + Math.random(),
            emoji: ingredient.emoji,
            left: ingredient.left,
            delay: i * 50,
        }));



        setParticleEffects((prev) => [...prev, ...particles]);
        setTimeout(() => {
            setParticleEffects((prev) => prev.filter((p) => !particles.includes(p)));
        }, 600);
    };






    return (
        <div className={`ingredient-catcher ${frenzy_mode ? 'frenzy-bg' : ''}`}>
            <div className="catcher-header">
                <h2>Ingredient Lab</h2>
                <p>Click to catch falling ingredients!</p>
                {difficulty_level > 1 && (
                    <div className="difficulty-badge">
                        Level {difficulty_level} {frenzy_mode && '🔥 FRENZY!'}
                    </div>
                )}
            </div>
            <div className="catcher-area">
                {falling_ingredients.map((ingredient) => (
                    <div
                        key={ingredient.id}
                        className="falling-ingredient"
                        style={{
                            left: `${ingredient.left}%`,
                            animationDuration: `${ingredient.animationDuration}ms`,
                        }}
                        onClick={() => handleCatch(ingredient)}
                    >
                        {ingredient.emoji}
                    </div>
                ))}
                {particle_effects.map((particle) => (
                    <div
                        key={particle.id}
                        className="catch-particle"
                        style={{
                            left: `${particle.left}%`,
                            animationDelay: `${particle.delay}ms`,
                        }}
                    >
                        {particle.emoji}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default IngredientCatcher;
