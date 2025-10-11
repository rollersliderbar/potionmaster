import React from 'react';




//potion brewin display n buton



interface PotionBrewingProps {
    potion_count: number;
    total_brews: number;
    potions_per_brew: number;
    onBrew: () => void;
}





const PotionBrewing: React.FC<PotionBrewingProps> = ({ 
    potion_count, 
    total_brews, 
    potions_per_brew,
    onBrew 
}) => {



    console.log("PotionBrewing componet renderd, potions:", potion_count);



    let debug_potion_placeholder = 0;  





    return (
        <div className="potion-display-section">
            <h3 className="potion-header">Potion Inventory</h3>
            <div className="potion-counter big">
                <span className="potion-emoji">🧪</span>
                <span className="potion-amount">{potion_count}</span>
                <span className="potion-label"> potions</span>
            </div>





            
            <div className="potion-brewing-zone" style={{ marginTop: '20px' }}>
                <button
                    onClick={onBrew}
                    className='brew-potion-btn'
                    style={{
                        padding: '15px 25px',
                        fontSize: '18px',
                        backgroundColor: '#8e44ad',
                        border: '3px solid #9b59b6',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}
                >
                    🔮 Brew Potion 🔮
                </button>
            </div>





            
            <p style={{ fontSize: '12px', color: 'gray', marginTop: '10px' }}>
                Debug: debug_potion_placeholder = {debug_potion_placeholder}
            </p>



            <p style={{
                fontSize: '11px', 
                color: '#9b59b6',
                marginTop: '5px'
            }}>
                Stat     s: total brews = {total_brews}
            </p>
        </div>
    );
};





export default PotionBrewing;