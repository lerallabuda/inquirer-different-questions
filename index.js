import inquirer from 'inquirer';

const questions = [
  {
    type: 'input',
    name: 'nickname',
    message: 'Enter your nickname:'
  },
  {
    type: 'number',
    name: 'favoriteNumber',
    message: 'What is your favorite number?'
  },
  {
    type: 'confirm',
    name: 'likesCoffee',
    message: 'Do you like coffee?'
  },
  {
    type: 'list',
    name: 'preferredPet',
    message: 'Which pet would you like to have?',
    choices: ['Cat', 'Dog', 'Hamster', 'Parrot']
  },
  {
    type: 'checkbox',
    name: 'hobbies',
    message: 'Select your favorite hobbies:',
    choices: ['Reading', 'Gaming', 'Sports', 'Music', 'Coding']
  },
  {
    type: 'password',
    name: 'secretWord',
    message: 'Enter a secret word (hidden):'
  },
  {
    type: 'editor',
    name: 'dreamDestination',
    message: 'Write about your dream vacation destination:'
  }
];

inquirer.prompt(questions).then(answers => {
  console.log('Your answers:', answers);
});