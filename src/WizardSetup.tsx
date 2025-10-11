import React from 'react';




//wizzard name input



interface WizardSetupProps {
    wizard_name: string;
    onNameChange: (name: string) => void;
}





const WizardSetup: React.FC<WizardSetupProps> = ({ wizard_name, onNameChange }) => {



    console.log("WizardSetup componet renderd");





    const handleNameInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log("wizard name inpt changed");



        const inputValue = event.target.value;
        console.log('new inpt value:', inputValue);





        
        if (inputValue.length > 40) {
            console.log("bruh name too long wtf");
            const truncated = inputValue.substring(0, 40);
            onNameChange(truncated);
            console.log("truncted to:", truncated);
        } else {
            onNameChange(inputValue);
            console.log("wizard name updated to:", inputValue);
        }





        if (inputValue === '') {
            console.log('empty name lol');
        }
    };





    return (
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
                    onChange={handleNameInput}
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
    );
};





export default WizardSetup;