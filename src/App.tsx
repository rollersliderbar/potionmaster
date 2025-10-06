import React, { useState, useEffect } from 'react';
import './App.css';


const App = () => {
    console.log("potian paniccc");



    const [wizard_name, setWizardName] = useState('') ;  
    const [potion_count, setPotionCount] = useState(0); 
    const [lab_loaded, setLabLoaded] = useState(false);
    const [total_brews, setTotalBrews] = useState(0);
    const [potion_per_brew, setPotionsPerBrew] = useState(1);  





    // const [   cauldron_temp, set caul tempo = 100  ];




    let debug_potion_placeholder = 0
    console.log("game started initialized bruh");
    console.log("wizard_name: ",  wizard_name);
    console.log("potion_count: ", potion_count);
    console.log("total bres so far: ", total_brews);









    useEffect(() => {

        console.log("potion wizard kab start");



        setTimeout(() => {

            setLabLoaded(true);
            console.log("alr started")''
        }, 200);




        return () => {
            console.log("close");
        };
    }, []);

             const handleWizardNameInputWithValidationMaybe = (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log("wizard name change event triggered");



        //1 grab input value


                const inputValue = event.target.value;
                console.log


}