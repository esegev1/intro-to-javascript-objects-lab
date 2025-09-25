const pokemon = require('./data.js');

const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
}

//Exercise 1
// console.dir(pokemon, { maxArrayLength: null })


//Exercise 2
// console.log(game);

/*
Exercise 3
1. Add a new property to the `game` object. Let's call it "difficulty".
2. Choose a value for "difficulty" that you think fits the game. Ex: "Easy", "Med" or "Hard". How would you assign it?


Solve Exercise 3 here:
*/


game.difficulty = "Med";

// console.log(`Exercise 3: ${JSON.stringify(game)}`);

/*
Exercise 5
1. Choose three more Pokémon from the `pokemon` array and add them to your party.
2. Consider different attributes like 'type' or 'HP' for your selection. Which array method will you use to add them?


Solve Exercise 5 here:
*/

const opponents = 3;
const oppArr = [];
const oppListLength = pokemon.length

for(let index =0; index < opponents; index++) {
    let randomOpp = Math.round(Math.random() * 150);
    // console.log(`randomOpp: ${randomOpp}`);
    // console.log(`Search: ${oppArr.indexOf(randomOpp)}`);
    if(oppArr.indexOf(randomOpp) < 0) {
        oppArr.push(randomOpp);
        // console.log(`adding ${pokemon[randomOpp]}`);
        game.party.push(pokemon[randomOpp]);
    } 
}

console.log(`game.party: ${JSON.stringify(game.party)}`);


/*
Exercise 6
1. Set the `completed` property to true for gyms with a difficulty below 3.
2. Think about how you'd loop through the `gyms` array to check and update the `completed` property.


Solve Exercise 6 here:
*/

game.gyms.forEach((gym) => {
    if(gym.difficulty < 3) {
        gym.completed = true;
    }
});

console.log (game.gyms);


/*
Exercise 7
1. Evolve the starter Pokémon you added to your party earlier. Each starter Pokémon evolves into a specific one.
2. How would you replace the current starter Pokémon in your party with its evolved form?

Hint: 
  - Pokemon 1: Bulbasaur evolves into Pokemon 2: Ivysaur
  - Pokemon 4: Charmander evolves into Pokemon 5: Charmeleon
  - Pokemon 7: Squirtle evolves into Pokemon 8: Wartortle
  - Pokemon 25: Pikachu evolves into Pokemon 26: Raichu

More Hints: The existing starter Pokemon will be *replaced* in your party with the Pokemon it evolved into. When working with an array of objects, the splice() array method is ideal for replacing one element with another. 


Solve Exercise 7 here:
*/

function evolve(party) {
    let newParty= [];
    for(const attendee of party) {
        // console.log(`iteration: ${JSON.stringify(attendee)}`);
        let nextStage = attendee.number; //numbers start at 1, index at 0, so no need to do +1 here
        newParty.push(pokemon[nextStage]);
        // console.log(`iteration: ${JSON.stringify(pokemon[nextStage])}`);
    }
    // console.log(`after iteration ${newParty}`);
    return newParty
}

console.log(`Current party: ${JSON.stringify(game.party)}`);


const newParty = evolve(game.party);

game.party = newParty;

console.log(`New party: ${JSON.stringify(game.party)}`);


/*
Exercise 8
1. Print the name of each Pokémon in your party.
2. Consider using a loop or an array method to access each Pokémon's name.

Solve Exercise 8 here:
*/

for(const attendee of game.party) {
    console.log(`attendee name: ${attendee.name}`);
}

/*
Exercise 9
1. Can you print out all the starter Pokémon from the `pokemon` array?
2. Think about how you can identify a starter Pokémon and then log their names.


Solve Exercise 9 here:
*/

for(const item of pokemon) {
    // console.log(`at: ${JSON.stringify(attendee)}`);
    if(item.starter === true) {
        console.log(`item: ${JSON.stringify(item)}`);
    }
}

console.log(``);
/*
Exercise 10
Create a method called `catchPokemon` and add it to the `game` object. You should not need to edit the original game object directly. This method should:
  - Accept an object as a parameter called `pokemonObj`
  - Add the `pokemonObj` to the `game.party` array.
  - not return anything

After writing this method, call it and pass in a Pokemon object of your choice from the `pokemon` data to catch it.

Solve Exercise 10 here:
*/


//add method catchPokemon(pokemonObj) to game
game.catchPokemon = function(pokemonObj) {
    game.party.push(pokemonObj);
};

game.catchPokemon(pokemon[15]);

console.log(`Game party: ${JSON.stringify(game.party)}`);

console.log(``);

/*
Exercise 11
1. Copy the `catchPokemon` method that you just wrote above, and paste it below. Modify it so that it also decreases the number of pokeballs in your inventory each time you catch a Pokémon.
2. How will you find and update the quantity of pokeballs in the `game.items` array?

Tips:
For this exercise, it's okay to have a negative number of pokeballs.
After updating the method, call it and pass in a Pokemon object of your choice from the `pokemon` data to catch it.
Also, log the `game.items` array to confirm that the pokeball quantity is being decremented.

Solve Exercise 11 here:
*/


game.catchPokemon = function(pokemonObj) {
    game.party.push(pokemonObj);
    for(const item of game.items){
        if(item.name === 'pokeball') {
            item.quantity -= 1;
        }
    }
};

console.log(`${JSON.stringify(game.items, null, 2)}`);
console.log(``);

game.catchPokemon(pokemon[23])

console.log(`${JSON.stringify(game.items, null, 2)}`);

console.log(``);


/*
Exercise 12
1. Similar to Exercise 6, now complete gyms with a difficulty below 6. How will you approach this?
 (change the value of `complete` in the qualifying objects from false to true).

Solve Exercise 12 here:
*/

console.log(`${JSON.stringify(game.gyms, null, 2)}`);
console.log(``);

game.completeGyms = function (difficulty) {
    game.gyms.forEach((gym) => {
        if(gym.difficulty < difficulty) {
            gym.completed = true;
        }
    });
};

game.completeGyms(6);

console.log(`${JSON.stringify(game.gyms, null, 2)}`);

console.log(``);

/*
Exercise 13
1. Create a `gymStatus` method in `game` to tally completed and incomplete gyms.
2. How will you iterate through the `gyms` array and update the tally? Remember to log the final tally.

This method should:
  - Not accept any arguments.
  - Initially create a constant `gymTally`, which is an object that has two 
    properties: `completed` and `incomplete`, both of which are initially set to 0.
  - Iterate through the objects in the `game.gyms` array and update the 
    properties on `gymTally` as follows: 
    - `completed` should count how many gyms in the array have a value of `true` 
      for their `completed` property. 
    - `incomplete` should count how many gyms in the array have a value of 
      `false` for their `completed` property.
  - Log the value of `gymTally`.
  - The method should not return anything.

For example, if five gym objects have a value of `true` on their `completed` property and three gym objects have a value of `false` on their `completed` property, the logged value would be: `{ completed: 5, incomplete: 3 }`.

Solve Exercise 13 here:
*/

game.gymStatus = function () {
    let gymTally = 0;
    
    for(const gym of game.gyms) {
        if(gym.completed === true) {
            gymTally += 1;
        }
    };

    game.completeGymTally = gymTally;
};

game.gymStatus();

console.log(`GAME OBJECT:`);
console.log(`${JSON.stringify(game, null, 2)}`);

console.log(``);



/*
Exercise 14
1. Add a `partyCount` method to `game` that counts the number of Pokémon in your party.

This method should:
  - Not accept any arguments.
  - Count the number of Pokemon in the party.
  - return the found number of Pokemon in the party.

Solve Exercise 14 here:
*/

game.partyCount = function() {
    let count = game.party.length;
    return count;
};

console.log(`Party count: ${game.partyCount()}`);
console.log(``);

/*
Exercise 15
1. Now, complete gyms with a difficulty below 8. Reflect on how this is similar to or different from the previous gym exercises.
(change the value of `complete` in the qualifying objects from false to true).

Solve Exercise 15 here:
*/


game.completeGyms(8)
console.log(`Party count: ${JSON.stringify(game.gyms, null, 2)}`);
console.log(``);

/*
Exercise 16
1. Log the entire `game` object to the console. Take a moment to review the changes you've made throughout the exercises.

Solve Exercise 16 here:
*/

console.log(`GAME: ${JSON.stringify(game, null, 2)}`);
console.log(``);

/*
Exercise 17
1. Arrange the Pokémon in `game.party` by their HP. The one with the highest HP should come first.
2. You'll need to use the `.sort()` method. How does the compare function work in sorting numbers?


Solve Exercise 17 here:
*/

function compareFn(a,b) {
    let aHP = a.hp;
    let bHP = b.hp;
    
    return aHP - bHP;
}

console.log(`Party: ${JSON.stringify(game.party, null, 2)}`);
console.log(``);

game.party.sort(compareFn);

console.log(`Party: ${JSON.stringify(game.party, null, 2)}`);
console.log(``);


/*
Exercise 18
Add a new property to the `game` object called `collection` and initialize its value to an empty array.

Copy the `catchPokemon` method you wrote in Exercise Twelve and paste it below. Modify it so that:
  - Ensure that no more than six Pokemon can be in the party at any time. 
    Excess Pokemon should be placed in the `game.collection` array.
  - It's up to you how to distribute Pokemon in a situation where more than six 
    would be placed into the `game.party` array.

Again, for this exercise, it's okay to have a negative number of pokeballs.

After updating the method, use it by calling it and passing in a pokemon object of your choice from the `pokemon` data to catch it.

Also, log the `game.items` array to confirm that the pokeball quantity is being decremented.

Solve Exercise 18 here:
*/

game.collection = [];

game.catchPokemon = function(pokemonObj) {
    
    if(game.party.length < 6) {
        game.party.push(pokemonObj);
    } else {
        game.collection.push(pokemonObj);
    }
    for(const item of game.items){
        if(item.name === 'pokeball') {
            item.quantity -= 1;
        }
    }
};

console.log(`Items: ${JSON.stringify(game.items, null, 2)}`);

game.catchPokemon(pokemon[24]);

game.catchPokemon(pokemon[63]);
// game.catchPokemon(pokemon[84]);

console.log(`Items: ${JSON.stringify(game.items, null, 2)}`);
console.log(`Collection: ${JSON.stringify(game.collection, null, 2)}`);


/*
Exercise 19
Copy the `catchPokemon` method that you just wrote above, and paste it below. The time has come to make it so that we cannot catch a Pokemon when we do not have any pokeballs to catch it with. 

Modify the method so that if there are no pokeballs a message will be displayed that there are not enough pokeballs to catch the desired Pokemon.

Also, ensure that the Pokemon isn't added to the `game.party` or the `game.collection`.

Solve Exercise 19 here:
*/

game.catchPokemon = function(pokemonObj) {
    let pokeballBal = game.items[1].quantity;

    if(pokeballBal < 1) {
        console.log(`Sorry, not enough pokeballs to catch another one!`);
    } else {
        if(game.party.length < 6) {
            game.party.push(pokemonObj);
        } else {
            game.collection.push(pokemonObj);
        }
        game.items[1].quantity -= 1;
    }
};




/*
Exercise 20
Copy the `catchPokemon` method that you just wrote above, and paste it below. Modify is so that you can just pass in the name of a Pokemon instead of an entire object, and the method will look up the Pokemon from the data set for you.

The string passed in should be allowed to be any case (for example, if the string 'PiKacHU' is passed to the function, it should match to 'Pikachu' in the data set). 

If there is not a match, then return a string noting that the selected Pokemon does not exist. Ensure you do not decrement the pokeball count if an invalid Pokemon name is passed in, and also ensure that the Pokemon isn't added to the `game.party` or the `game.collection`.

Solve Exercise 20 here:
*/


game.catchPokemon = function(pokemonName) {
    let pokeballBal = game.items[1].quantity;
    
    console.log(``);
    if(pokeballBal < 1) {
        console.log(`Sorry, not enough pokeballs to catch another one!`);
    } else {
        // console.log(`You have enoigh money`);
        let pokemonObj = {};
        let fixedName = pokemonName.toLowerCase();
        
        for(let i=0; i < pokemon.length; i++) {
            let pokemonName = pokemon[i].name.toLowerCase();
            if(fixedName === pokemonName) {
                // console.log(`found a match`);
                pokemonObj = pokemon[i];
                break;
            }
        };
        //  console.log(`${Object.keys(pokemonObj).length}`);
        if(Object.keys(pokemonObj).length === 0){
            console.log(`That Pokemon does not exist!`);    
        } else {
            if(game.party.length < 6) {
                game.party.push(pokemonObj);
            } else {
                game.collection.push(pokemonObj);
            }
            game.items[1].quantity -= 1;        
        }   
    }
};


game.catchPokemon(`pidgey`);

/*
Exercise 21
Dynamically construct an object with the existing `pokemon` data sorted by the different pokemon types. The object will have this structure:

{
  grass: [
    { number: 1, name: 'Bulbasaur', type: 'grass', hp: 45, starter: true },
    { number: 2, name: 'Ivysaur', type: 'grass', hp: 60, starter: false },
    { number: 3, name: 'Venusaur', type: 'grass', hp: 80, starter: false },
    * more grass type Pokemon objects...
  ],
  fire: [
    { number: 4, name: 'Charmander', type: 'fire', hp: 39, starter: true },
    * more fire type Pokemon objects...
  ],
  water: [
    * water type Pokemon objects...
  ],
  * etc... until there is an array for every Pokemon type!
}

Log the object when it's constructed.

Solve Exercise 21 here:
*/

const pokemonByType = {};

let types = [];

for(const char of pokemon) {
    if(types.includes(char.type) === false) {
        types.push(char.type);
        pokemonByType[char.type] = []
    }

    pokemonByType[char.type].push(char);

};

console.log(`${types}`);


console.log(`pokemonByType: ${JSON.stringify(pokemonByType, null, 2)}`);

