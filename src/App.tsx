import React, { useState, useEffect } from 'react';
import './App.css';


// FEATURE: ingredient catching system - falling ingredients u can click to catch
// adds random falling ingredients every few seconds that give bonus potions




const App = () => {
    console.log("potian paniccc");




    const [wizard_name, setWizardName] = useState('') ;  
    const [potion_count, setPotionCount] = useState(0); 
    const [lab_loaded, setLabLoaded] = useState(false);
    const [total_brews, setTotalBrews] = useState(0);
    const [potions_per_brew, setPotionsPerBrew] = useState(1);  



    // ingredient catching stuff
    const [falling_ingredients, setFallingIngredients] = useState<any[]>([]);
    const [ingredients_caught, setIngredientsCaught] = useState(0);




    // const [   cauldron_temp, set caul tempo = 100  ];





    let debug_potion_placeholder = 0
    console.log("game started initialized bruh");
    console.log("wizard_name: ",  wizard_name);
    console.log("potion_count: ", potion_count);
    console.log("total bres so far: ", total_brews);
    console.log("ingredients in air rn: ", falling_ingredients.length);










    useEffect(() => {


        console.log("potion wizard kab start");




        setTimeout(() => {


            setLabLoaded(true);
            console.log("alr started")
        }, 200);





        return () => {
            console.log("close");
        };
    }, []);



    // ingredient spawner - makes random ingredients fall from sky lol
    useEffect(() => {
        if(!lab_loaded) return;  // dont spawn till lab loads


        console.log("ingredient spawner activated");


        const ingredient_types = ['🍄', '🌿', '⭐', '🦎', '🕷️', '👁️'];  // magical ingredient emojis af




        const spawnIngredient = () => {
            const random_ingredient = ingredient_types[Math.floor(Math.random() * ingredient_types.length)];
            const random_x_position = Math.random() * 80;  // random horizontal position (0-80%)



            const new_ingredient = {
                id: Date.now() + Math.random(),  // unique id cuz
                emoji: random_ingredient,
                x_pos: random_x_position,
                potion_value: Math.floor(Math.random() * 3) + 1  // gives 1-3 potions when caught
            };


            console.log("spawning ingredient:", new_ingredient.emoji, "at x:", new_ingredient.x_pos);


            setFallingIngredients(prev => [...prev, new_ingredient]);



            // remove ingredient after 4 seconds if not caught (falls off screen)
            setTimeout(() => {
                setFallingIngredients(prev => prev.filter(ing => ing.id !== new_ingredient.id));
                console.log("ingredient", new_ingredient.emoji, "fell off screen - missed it bruh");
            }, 4000);
        };


        // spawn ingredient every 2-4 seconds randomly
        const spawn_interval = setInterval(() => {
            spawnIngredient();
        }, Math.random() * 2000 + 2000);  // random between 2-4 sec



        return () => {
            clearInterval(spawn_interval);
            console.log("ingredient spawner cleaned up");
        };


    }, [lab_loaded]);

             const handleWizardNameInputWithValidationMaybe = (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log("wizard name change event triggered");




        //1 grab input value



                const inputValue = event.target.value;
                console.log('input value: ', inputValue );





                //2 . log current state bv4 update


                console.log("curren t wizard name: b4 updates: ", wizard_name);


                //basic validation cuz ik u hackclubbers aint chill






                if(inputValue.length > 40) {
                    console.log("bruh dis name is way too long");
                    const truncatedValue = inputValue.substring(0, 40);
                    setWizardName(truncatedValue);
                    console.log("trunchated value of wizard name set: ", truncatedValue);





                }
                else{



                    setWizardName(inputValue);
                    console.log("wizard name updated");


                }






                if(inputValue === ''){
                    console.log("write sm name bruc");
                }




};



//potion brewing handler func






const handlePotionBrewClickWithBubbleEffect = () => {







            console.log("potions per brew: ", potions_per_brew);



            //update potion count with bonus

        
            const new_potion_count = potion_count + potions_per_brew;
            setPotionCount(new_potion_count);
            




            //track total brews





            const new_brew_count = total_brews + 1;
                     setTotalBrews(new_brew_count);
        console.log("total brews: ", new_brew_count);





              
 // TODO: add bubbling sound effect, like blooop or smt
        };




    // ingredient catch handler - when u click a falling ingredient
    const handleIngredientCatch = (ingredient: any) => {
        console.log("CAUGHT ingredient:", ingredient.emoji, "worth", ingredient.potion_value, "potions");


        // add potions based on ingredient value
        const new_potion_count = potion_count + ingredient.potion_value;
        setPotionCount(new_potion_count);
        console.log("potions updated from", potion_count, "to", new_potion_count);


        // track caught ingredients
        const new_caught_count = ingredients_caught + 1;
        setIngredientsCaught(new_caught_count);
        console.log("total ingredients caught:", new_caught_count);


        // remove caught ingredient from screen
        setFallingIngredients(prev => prev.filter(ing => ing.id !== ingredient.id));
    };






    // quest completion reward handlr





    const handleQuestRewardWithManaBonus = (reward: number) => {
        console.log("quest reward received:", reward);
        
        
        
        // add reward to potionz




        const new_potion_total = potion_count + reward;
        setPotionCount(new_potion_total);
        console.log("potions updated with quest reward from", potion_count, "to", new_potion_total);
        
        
        
    };




    const handleCauldronUpgradeAndUpdateStats = (cost: number, upgrade_id: number) => {
        console.log("cauldron upgrade purchase handler called");
        console.log("cost:", cost, "upgrade id:", upgrade_id);








        // deduct potionz






        const new_potion_amount = potion_count - cost;


        setPotionCount(new_potion_amount);


        console.log("potions after purchase", new_potion_amount);





        // increase potions per brew





        let bonus_amount = 0;
        if (upgrade_id===1){
            bonus_amount =1;


        } else if (upgrade_id===2){
            bonus_amount=2;
        } else if(upgrade_id===3){
            bonus_amount =5;
        }


        const new_potions_per_brew = potions_per_brew + bonus_amount;
        setPotionsPerBrew(new_potions_per_brew);
        console.log("potions per brew updated: ", potions_per_brew, "----> ", new_potions_per_brew)


    };


















    // render the wizard lab yo
    return (
        <div className="potion-panic-container main">
            <h1 className='game-title big'>🧙‍♂️ Potion Panic 🧪</h1>


            <div className='wizard-setup section'>
                <h2>Wizard Setup</h2>
                <div className="name-input-wrapper">
                    <label htmlFor='wizardNameInput' className='input-label'>
                        enter wizard name:
                    </label>
                    <input 
                        id="wizardNameInput"
                        type="text"
                        value={wizard_name}
                        onChange={handleWizardNameInputWithValidationMaybe}
                        placeholder='ur wizard name...'
                        className='wizard-name-input special'
                        style={{
                            padding: '10px',
                            margin: '10px 0',
                            border: '2px solid #9b59b6',
                            borderRadius: '5px',
                            fontSize: '16px',
                            width: '250px',
                            backgroundColor: '#1a1a2e'
                        }}
                    />
                </div>

              





                {wizard_name && (
                    <p className='wizard-display'>
                        Current wizard: <strong>{wizard_name}</strong>
                    </p>
                )}
            </div>






            <div className="potion-display-section">
                <h3 className="potion-header">Potion Inventory</h3>
                <div className="potion-counter big">
                     <span className="potion-emoji">🧪</span>
                    <span className="potion-amount">{potion_count}</span>
                    <span className="potion-label"> potions</span>
                </div>




                                {/* potion brewing zone display*/}


                                <div  className="potion-brewing-zone" style={{ marginTop: '20px'}}>





                                    <button
                                        onClick={handlePotionBrewClickWithBubbleEffect}
                                        className='brew-potion-btn'
                                        style={{
                                            padding: '15px 25px',
                                            fontSize: '18px',
                                            backgroundColor: '#8e44ad',
                                            border: '3px solid #9b59b6',
                                            color: 'white',
                                            fontWeight: 'bold',
                                            cursor: 'pointer'
                                    


                                        }}>
                                            🔮 Brew Potion 🔮
                                        </button>
                                </div>



                {/* debug info for potion count */}
                <p style={{ fontSize: '12px', color: 'gray', marginTop: '10px' }}>
                    Debug: debug_potion_placeholder = {debug_potion_placeholder}
                </p>


                <p style={{


                    fontSize: '11px', 
                    color: '#9b59b6',
                    marginTop: '5px'
                }}>Stat     s: total brews = {total_brews}</p>
            </div>




            {/* ingredient catching zone - where the magic happens lol */}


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
                    ingredients caught: {ingredients_caught}
                </p>


                {/* render all falling ingredients */}
                {falling_ingredients.map(ingredient => (
                    <div
                        key={ingredient.id}
                        className="falling-ingredient"
                        onClick={() => handleIngredientCatch(ingredient)}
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
                        waiting for ingredients to fall...
                    </p>
                )}


            </div>




   
            {!lab_loaded && (
                <div style={{ color: '#e67e22', marginTop: '20px' }}>
                    Loading Wizard Lab...
                </div>
            )}
        </div>
    );
};


export default App;