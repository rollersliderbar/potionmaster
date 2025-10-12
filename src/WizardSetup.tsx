import React, { useState } from 'react';


//wizard name setup component - makes wizard name input more fun



interface WizardSetupProps {
    wizard_name: string;
    onNameChange: (name: string) => void;
}

const WizardSetup: React.FC<WizardSetupProps> = ({ wizard_name, onNameChange }) => {
    console.log("WizardSetup loaded, wizard name:", wizard_name)
    
    
    
    const [temp_name, setTempName] = useState('');
    const [show_sparkles, setShowSparkles] = useState(false);



    //handle when user types
    const handleNameInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        console.log("name input:", val)
        setTempName(val);
    };




    //handle when user presses enter key
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && temp_name.trim()) {
            console.log("enter pressed, setting name:", temp_name.trim())
            onNameChange(temp_name.trim());
            
            
            
            //show sparkles effect
            setShowSparkles(true);
            setTimeout(() => setShowSparkles(false), 1500);
        }
    };




    //handle button click
    const handleSubmitClick = () => {
        if (temp_name.trim()) {
            console.log("submit button clicked, setting name:", temp_name.trim())
            onNameChange(temp_name.trim());
            
            
            
            //show sparkles effect
            setShowSparkles(true);
            setTimeout(() => setShowSparkles(false), 1500);
        }
    };

    
    
    
    
    //handle name change button
    const handleChangeName = () => {
        console.log("changing wizard name")
        onNameChange('');
        setTempName('');
    };




    if (!wizard_name) {
        return (
            <div className={`wizard-setup-card ${show_sparkles ? 'sparkle-effect' : ''}`}>
                <div className="wizard-icon">🧙‍♂️</div>
                <h2 className="wizard-title">✨ Enter Your Wizard Name ✨</h2>
                <p className="wizard-subtitle">Choose your magical identity wisely...</p>
                
                
                
                
                <div className="wizard-input-container">
                    <input
                        type="text"
                        className="wizard-input"
                        placeholder="Type your wizard name & press Enter 🪄"
                        value={temp_name}
                        onChange={handleNameInput}
                        onKeyPress={handleKeyPress}
                        maxLength={20}
                        autoFocus
                    />
                    
                    
                    
                    <button 
                        className="wizard-submit-btn"
                        onClick={handleSubmitClick}
                        disabled={!temp_name.trim()}
                    >
                        Begin Your Journey 🌟
                    </button>
                </div>
                
                
                
                
                {temp_name.length > 15 && (
                    <p className="wizard-warning">bruh thats a long name lol</p>
                )}
            </div>
        );
    }




    return (
        <div className="wizard-greeting-card">
            <div className="wizard-greeting-content">
                <span className="wizard-greeting-emoji">🧙‍♂️</span>
                <div className="wizard-greeting-text">
                    <div className="wizard-greeting-label">Master Wizard</div>
                    <div className="wizard-greeting-name">{wizard_name}</div>
                </div>
            </div>
            <button className="wizard-change-btn" onClick={handleChangeName}>
                Change Name 🪄
            </button>
        </div>
    );
};

export default WizardSetup;
