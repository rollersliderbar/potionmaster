import React, { useState, useEffect } from 'react';



//ingredinets catching thing



interface IngredientCatcherProps {
    lab_loaded: boolean;
    onCatch: (ingredient: any, potion_value: number) => void;
}





const IngredientCatcher: React.FC<IngredientCatcherProps> = ({ lab_loaded, onCatch }) => {



    const [falling_ingredients, setFallingIngredients] = useState<any[]>([]);
    const [ingredients_caught, setIngredientsCaught] = useState(0);





    console.log("IngredientCatcher componet renderd, ingredents in air:", falling_ingredients.length);





    useEffect(() => {
        if(!lab_loaded) return;  



        console.log("ingredent spawner activted");



        const ingredient_types = ['🍄', '🌿', '⭐', '🦎', '🕷️', '👁️'];  





        const spawnIngredient = () => {
            const random_ingredient = ingredient_types[Math.floor(Math.random() * ingredient_types.length)];
            const random_x_position = Math.random() * 80;  





            const new_ingredient = {
                id: Date.now() + Math.random(),  
                emoji: random_ingredient,
                x_pos: random_x_position,
                potion_value: Math.floor(Math.random() * 3) + 1  
            };



            console.log("spawnin ingredient:", new_ingredient.emoji, "at x:", new_ingredient.x_pos);



            setFallingIngredients((prev: any) => [...prev, new_ingredient]);





            
            setTimeout(() => {
                setFallingIngredients((prev: any) => prev.filter((ing: any) => ing.id !== new_ingredient.id));
                console.log("ingredient", new_ingredient.emoji, "fel off screen - missd it bruh");
            }, 4000);
        };



        
        const spawn_interval = setInterval(() => {
            spawnIngredient();
        }, Math.random() * 2000 + 2000);  





        return () => {
            clearInterval(spawn_interval);
            console.log("ingredient spawner cleand up");
        };



    }, [lab_loaded]);





    const handleIngredientClick = (ingredient: any) => {
        console.log("CAUGHT ingredient:", ingredient.emoji, "worth", ingredient.potion_value, "potions");



        
        onCatch(ingredient, ingredient.potion_value);



        
        const new_caught_count = ingredients_caught + 1;
        setIngredientsCaught(new_caught_count);
        console.log("total ingredents caught:", new_caught_count);



        
        setFallingIngredients((prev: any) => prev.filter((ing: any) => ing.id !== ingredient.id));
    };





    return (
        <div className="ingredient-catching-zone" style={{
            position: 'relative',
            height: '300px',
            marginTop: '30px',
            border: '3px dashed #9b59b6',
            borderRadius: '10px',
            overflow: 'hidden',
            backgroundColor: '#0f0f1e'
        }}>



            <h3 style={{ textAlign: 'center', color: '#9b59b6', marginTop: '10px' }}>
                🪄 Catch Falling Ingredients! 🪄
            </h3>



            <p style={{ textAlign: 'center', fontSize: '12px', color: 'gray' }}>
                ingredents caught: {ingredients_caught}
            </p>



            
            {falling_ingredients.map((ingredient: any) => (
                <div
                    key={ingredient.id}
                    className="falling-ingredient"
                    onClick={() => handleIngredientClick(ingredient)}
                    style={{
                        position: 'absolute',
                        left: `${ingredient.x_pos}%`,
                        fontSize: '40px',
                        cursor: 'pointer',
                        animation: 'fall 4s linear',
                        userSelect: 'none'
                    }}
                    title={`Worth ${ingredient.potion_value} potions!`}
                >
                    {ingredient.emoji}
                </div>
            ))}



            {falling_ingredients.length === 0 && lab_loaded && (
                <p style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: '#555',
                    fontSize: '14px'
                }}>
                    waitin for ingredients to fall...
                </p>
            )}



        </div>
    );
};





export default IngredientCatcher;
