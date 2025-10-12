import React, { useEffect } from 'react';


//toast notification component - shows popups n stuff




interface ToastProps {
    message: string;
    emoji?: string;
    onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, emoji = '✨', onClose }) => {
    console.log("toast notification shown:", message, emoji)
    
    
    
    useEffect(() => {
        //auto close after 3.5 seconds
        const timer = setTimeout(() => {
            console.log("toast closing")
            onClose();
        }, 3500);

        return () => clearTimeout(timer);
    }, [onClose]);




    return (
        <div className="toast-notification">
            <span className="toast-emoji">{emoji}</span>
            <p className="toast-message">{message}</p>
        </div>
    );
};

export default Toast;
