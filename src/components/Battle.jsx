function Battle (myStats, enemyStats) {
    
    let didWeWin = false;
    let didWeLose = false;

    let myHp;
    let myAttack;
    let myDefense;

    myStats.map(stat => {
        const value = stat['base_stat'];
        const name = stat.stat.name;
        if(name === "hp") {
            myHp = value;
        } else if (name === "attack") {
            myAttack = value;
        } else if (name === "defense") {
            myDefense = value;
        }
    })

    let enemyHp;
    let enemyAttack;
    let enemyDefense;

    enemyStats.map(stat => {
        const value = stat['base_stat'];
        const name = stat.stat.name;
        if(name === "hp") {
            enemyHp = value;
        } else if (name === "attack") {
            enemyAttack = value;
        } else if (name === "defense") {
            enemyDefense = value;
        }
    })

    while (!didWeLose && !didWeWin) {
        const myRandom = Math.floor(Math.random() * 39) + 217;
        const enemyDamage = ((((2 / 5 + 2) * myAttack * 60 / enemyDefense) / 50) + 2) * myRandom / 255;
        enemyHp -= enemyDamage;
        
        if (enemyHp <= 0) {
            didWeWin = true;
            break;
        }
        const enemyRandom = Math.floor(Math.random() * 39) + 217;
        const myDamage = ((((2/5+2)*enemyAttack*60/myDefense)/50)+2)*enemyRandom/255;
        myHp -= myDamage;

        if (myHp <= 0) {
            didWeLose = true;
        }
    }

    return didWeWin;
}

export default Battle;
