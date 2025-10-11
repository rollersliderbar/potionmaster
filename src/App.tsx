import React, { useState, useEffect } from 'react';
import './App.css';
import Spellbook from './Spellbook';
import WizardSetup from './WizardSetup';
import PotionBrewing from './PotionBrewing';
import IngredientCatcher from './IngredientCatcher';
import UpgradeShop from './UpgradeShop';


     
//splitted code into files
        

const App = () => {
    console.log("potian paniccc");




    const [wizard_name, setWizardName] = useState('');  
    const [potion_count, setPotionCount] = useState(0); 
    const [lab_loaded, setLabLoaded] = useState(false);
    const [total_brews, setTotalBrews] = useState(0);
    const [potions_per_brew, setPotionsPerBrew] = useState(1);    

    //spell stuf
    const [auto_brew_active, setAutoBrewActive] = useState(false);
    const [ingredient_magnet_active, setIngredientMagnetActive] = useState(false);


    // const [   cauldron_temp, set caul tempo = 100  ];




    console.log("game started initialized bruh");
    console.log("wizard_name: ",  wizard_name);
    console.log("potion_count: ", potion_count);
    console.log("total bres so far: ", total_brews);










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

    // potion brew handlr






const handlePotionBrewClickWithBubbleEffect = () => {







            console.log("potions per brew: ", potions_per_brew);



            //updat potion

        
            const new_potion_count = potion_count + potions_per_brew;
            setPotionCount(new_potion_count);
            



            //trck brews





            const new_brew_count = total_brews + 1;
                     setTotalBrews(new_brew_count);
        console.log("total brews: ", new_brew_count);





              
 // TODO add sound mayb
        };




    //ingredinet caut callback
    const handleIngredientCaught = (_ingredient: any, potion_value: number) => {
        console.log("ingredient caught calback, addin", potion_value, "potions");


        
        const new_potion_count = potion_count + potion_value;
        setPotionCount(new_potion_count);
        console.log("potions updated frm", potion_count, "to", new_potion_count);
    };




    //spel cast handlr
    const handleSpellCast = (spell_id: number, cost: number) => {
        console.log("spell cast calback triggered, spel id:", spell_id, "cost:", cost);


        
        const new_potion_count = potion_count - cost;
        setPotionCount(new_potion_count);
        console.log("potions aftr castin spell:", new_potion_count);
    };




    // spel efect handlr
    const handleSpellEffect = (spell_id: number, duration?: number) => {
        console.log("spell efect triggerd, spel id:", spell_id, "durtion:", duration);


        if (spell_id === 1) {
            
            console.log("activtin auto brew for", duration, "secs");
            setAutoBrewActive(true);


            setTimeout(() => {
                setAutoBrewActive(false);
                console.log("auto brew efect ended");
            }, (duration || 0) * 1000);


        } else if (spell_id === 2) {
            
            console.log("activating ingredent magnet for", duration, "sec");
            setIngredientMagnetActive(true);


            setTimeout(() => {
                setIngredientMagnetActive(false);
                console.log("ingredent magnet efect ended");
            }, (duration || 0) * 1000);


        } else if (spell_id === 3) {
            
            console.log("potion burst! addin 3 potions instnatly");
            const burst_potion_count = potion_count + 3;
            setPotionCount(burst_potion_count);
        }
    };




    
    useEffect(() => {
        if (!auto_brew_active) return;


        console.log("auto brew efect runnin");


        const auto_brew_interval = setInterval(() => {
            setPotionCount(prev => {
                const new_count = prev + 1;
                console.log("auto brew: potion count", prev, "->", new_count);
                return new_count;
            });
        }, 2000);  


        return () => {
            clearInterval(auto_brew_interval);
            console.log("auto brew intrval cleared");
        };
    }, [auto_brew_active]);




    //upgrade purchase handlr
    const handleUpgradePurchase = (upgrade_id: number, cost: number, bonus: number) => {
        console.log("upgrade purchse calback, id:", upgrade_id, "cost:", cost, "bonus:", bonus);




        const new_potion_count = potion_count - cost;
        setPotionCount(new_potion_count);
        console.log("potions aftr purchse:", new_potion_count);




        const new_potions_per_brew = potions_per_brew + bonus;
        setPotionsPerBrew(new_potions_per_brew);
        console.log("potions per brew updated frm", potions_per_brew, "to", new_potions_per_brew);
    };




    




















    
    return (
        <div className="potion-panic-container main">
            <h1 className='game-title big'>🧙‍♂️ Potion Panic 🧪</h1>


            
            <WizardSetup 
                wizard_name={wizard_name}
                onNameChange={setWizardName}
            />


            
            <PotionBrewing 
                potion_count={potion_count}
                total_brews={total_brews}
                potions_per_brew={potions_per_brew}
                onBrew={handlePotionBrewClickWithBubbleEffect}
            />


            
            <IngredientCatcher 
                lab_loaded={lab_loaded}
                onCatch={handleIngredientCaught}
            />




            
            <Spellbook 
                potion_count={potion_count}
                onCastSpell={handleSpellCast}
                onSpellEffect={handleSpellEffect}
            />




            
            <UpgradeShop 
                potion_count={potion_count}
                potions_per_brew={potions_per_brew}
                onPurchaseUpgrade={handleUpgradePurchase}
            />




   
            {!lab_loaded && (
                <div style={{ color: '#e67e22', marginTop: '20px' }}>
                    Loading Wizard Lab...
                </div>
            )}
        </div>
    );
};


export default App;