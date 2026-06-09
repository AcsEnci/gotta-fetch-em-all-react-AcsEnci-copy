import React from "react";

function BackButton({ handleBackToLocations }) {
    return (
        <div>
            <div>
                <button onClick={handleBackToLocations}>Go back to the locations</button>
            </div>
        </div>
    );
}

export default BackButton;
