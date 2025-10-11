import React, { useState } from 'react';
import './UpgradeShop.css';
import { available_upgrades, Upgrade } from './upgrades';



//upgrade shop for permanent buffs



interface UpgradeShopProps {
    potion_count: number;
    potions_per_brew: number;
    onPurchaseUpgrade: (upgrade_id: number, cost: number, bonus: number) => void;
}





const UpgradeShop: React.FC<UpgradeShopProps> = ({ 
    potion_count, 
    potions_per_brew,
    onPurchaseUpgrade 
}) => {



    console.log("UpgradeShop component renderd, potions:", potion_count);





    const [purchased_upgrades, setPurchasedUpgrades] = useState<number[]>([]);





    const handleUpgradePurchase = (upgrade: Upgrade) => {
        console.log("tryin to buy upgrade:", upgrade.name);





        if (potion_count < upgrade.cost) {
            console.log("cant affor dis bruh, need", upgrade.cost, "have", potion_count);
            return;
        }





        if (purchased_upgrades.includes(upgrade.id)) {
            console.log("alredy bought this one lol");
            return;
        }





        console.log("PURCHASED upgrade:", upgrade.name, "✨");





        onPurchaseUpgrade(upgrade.id, upgrade.cost, upgrade.bonus);





        setPurchasedUpgrades(prev => [...prev, upgrade.id]);
        console.log("upgrade added to purchased list");
    };





    return (
        <div className="upgrade-shop-container">
            <h2>🏪 Upgrade Shop 🏪</h2>





            <p style={{ textAlign: 'center', fontSize: '0.9em', color: '#95a5a6', marginBottom: '10px' }}>
                permanent upgrades to brew more potions
            </p>





            <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                <span style={{ color: '#3498db', fontSize: '1.1em', fontWeight: 'bold' }}>
                    Current: {potions_per_brew} potions per brew
                </span>
            </div>





            <div className="upgrades-grid">
                {available_upgrades.map(upgrade => {
                    const already_purchased = purchased_upgrades.includes(upgrade.id);
                    const cant_afford = potion_count < upgrade.cost;





                    return (
                        <div
                            key={upgrade.id}
                            className={`upgrade-card ${already_purchased ? 'purchased' : ''}`}
                            onClick={() => !already_purchased && handleUpgradePurchase(upgrade)}
                            style={{
                                opacity: cant_afford && !already_purchased ? 0.6 : undefined,
                                cursor: already_purchased ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {already_purchased && (
                                <div className="purchased-badge">
                                    ✓ OWNED
                                </div>
                            )}





                            <span className="upgrade-emoji">{upgrade.emoji}</span>
                            <div className="upgrade-name">{upgrade.name}</div>
                            <div className="upgrade-description">{upgrade.description}</div>
                            <div className="upgrade-cost">
                                Cost: {upgrade.cost} 🧪
                            </div>





                            {cant_afford && !already_purchased && (
                                <div style={{
                                    fontSize: '0.75em',
                                    color: '#e74c3c',
                                    textAlign: 'center',
                                    marginTop: '5px'
                                }}>
                                    need {upgrade.cost - potion_count} more potions
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>





            <p style={{ fontSize: '10px', color: '#7f8c8d', marginTop: '15px', textAlign: 'center' }}>
                debug: upgrades owned = {purchased_upgrades.length}
            </p>





        </div>
    );
};





export default UpgradeShop;
