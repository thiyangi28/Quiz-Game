class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }
  preload() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    let progressBar = this.add.graphics();
    let progressBox = this.add.graphics();
    progressBox.fillStyle(0x222222, 0.8);
    progressBox.fillRect(width / 4, height / 2 - 30, width / 2, 50);

    let loadingText = this.make.text({
      x: width / 2,
      y: height / 2 - 50,
      text: 'Loading...',
      style: { font: '20px monospace', fill: '#ffffff' }
    });
    loadingText.setOrigin(0.5, 0.5);

    let percentText = this.make.text({
      x: width / 2,
      y: height / 2,
      text: '0%',
      style: { font: '18px monospace', fill: '#ec1f1fff' }
    });
    percentText.setOrigin(0.5, 0.5);

    this.load.on('progress', (value) => {
      percentText.setText(parseInt(value * 100) + '%');
      progressBar.clear();
      progressBar.fillStyle(0xffffff, 1);
      progressBar.fillRect(width / 4 + 10, height / 2 - 20, (width / 2 - 20) * value, 30);
    });

    this.load.on('complete', () => {
      progressBar.destroy();
      progressBox.destroy();
      loadingText.destroy();
      percentText.destroy();
    });

    this.load.audio('bgMusic', 'assets/quirky-Dog.mp3');
    this.load.video('bgVideo', 'assets/motionBack.mp4', 'loadeddata', false, true);
    this.load.json('categories', 'assets/categories.json');
    this.load.image('questionBg', 'assets/information.jpg');
    this.load.audio('gameOverSound', 'assets/game-over.mp3');
  }
  create() {
    this.scene.start('CategoryScene');
  }
}

class CategoryScene extends Phaser.Scene {
  constructor() { super('CategoryScene'); }
  init() {
    this.categories = this.cache.json.get('categories') || {
      "Science and Technology": [
        { question: "What is the chemical symbol for gold?", choices: ["Ag", "Fe", "Au", "Gd"], answer: 2 },
        { question: "Which law states that an object at rest stays at rest unless acted upon by an external force?", choices: ["Ohm's Law", "Newton's First Law of Motion", "Boyle's Law", "Hooke's Law"], answer: 1 },
        { question: "Which gas do plants release during photosynthesis?", choices: ["Oxygen (O₂)", "Carbon dioxide (CO₂)", "Nitrogen (N₂)", "Hydrogen (H₂)"], answer: 0 },
        { question: "What is the main ingredient in glass?", choices: ["Calcium carbonate", "Sodium chloride", "Aluminum oxide", "Silica"], answer: 3 },
        { question: "Which part of the body produces insulin?", choices: ["Liver", "Kidney", "Pancreas", "Heart"], answer: 2 },
        { question: "What phenomenon causes rainbows?", choices: ["Refraction", "Evaporation", "Condensation", "Diffusion"], answer: 0 },
        { question: "What type of energy is stored in food? ", choices: ["Electrical energy", "Nuclear energy", "Chemical energy", "Mechanical energy"], answer: 2 },
        { question: "What is the gas that fills electric light bulbs?", choices: ["Oxygen", "Hydrogen", "Carbon dioxide", "Argon"], answer: 3 },
        { question: "What is the full form of NASA?", choices: ["National Aeronautics and Space Agency", "National Aeronautics and Space Administration", "National Aerospace and Science Administration", "National Aeronautics and Solar Association"], answer: 1 },
        { question: "Who developed the theory of evolution by natural selection?", choices: ["Charles Darwin", "Isaac Newton", "Albert Einstein", "Gregor Mendel"], answer: 0 },
      ],
      "General Knowledge": [
        { question: "Who is known as the missile man of India?", choices: ["Dr. APJ Abdul Kalam", "Homi Bhabha", "Rajendra Prasad", "Sarvepalli Radhakrishnan"], answer: 0 },
        { question: "What is the largest ocean in the world?", choices: ["The Atlantic Ocean", "The Pacific Ocean", "The Indian Ocean", "The Arctic Ocean"], answer: 1 },
        { question: "Who was the first President of the United States?", choices: ["Abraham Lincoln", "Thomas Jefferson", "John Adams", "George Washington"], answer: 3 },
        { question: "What is the largest continent on Earth?", choices: ["Africa", "Europe", "Asia", "Antarctica"], answer: 2 },
        { question: "Who wrote Romeo and Juliet?", choices: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"], answer: 1 },
        { question: "In which language was the novel Don Quixote originally written?", choices: ["English", "French", "Italian", "Spanish"], answer: 3 },
        { question: "What is the freezing point of water (in degrees Celsius)?", choices: ["0°C ", "-10°C", "-1°C", "100°C"], answer: 0 },
        { question: "Who discovered America in 1492?", choices: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "Hernán Cortés"], answer: 1 },
        { question: "Who was known as the Iron Lady?", choices: ["Indira Gandhi", "Angela Merkel", "Golda Meir", "Margaret Thatcher"], answer: 3 },
        { question: "What instrument has 88 keys?", choices: ["Organ", "Harpsichord", "Piano", "Accordion"], answer: 2 },
      ],
      "Geography and History": [
        { question: "What is the smallest country in the world by area?", choices: ["Vatican City", "Monaco", "Nauru", "San Marino"], answer: 0 },
        { question: "Which mountain is the highest in the world?", choices: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"], answer: 2 },
        { question: "Which island is the largest in the world?", choices: ["New Guinea", "Greenland", "Borneo", "Madagascar"], answer: 1 },
        { question: "Which country is NOT crossed by the Equator?", choices: ["Kenya", "Indonesia", "Egypt", "Brazil"], answer: 2 },
        { question: "Which country is known as the Land of a Thousand Elephants?", choices: ["Thailand", "Bhutan", "Cambodia", "Laos"], answer: 3 },
        { question: "Which country’s flag is the only one in the world not to have four sides?", choices: ["Japan", "France", "Brazil", "Nepal"], answer: 3 },
        { question: "What is the capital city of Jamaica?", choices: ["Kingston", "Montego Bay", "Ocho Rios", "Portmore"], answer: 0 },
        { question: "Which country has the most lakes in the world?", choices: ["Russia", "Canada", "United States", "China"], answer: 1 }
      ],
      "Sports and Games": [
        { question: "Which language is primarily used for web development?", choices: ["Python", "C++", "JavaScript", "Java"], answer: 2 },
        { question: "What does CSS stand for?", choices: ["Cascading Style Sheets", "Computer Style Syntax", "Creative Style System", "Cascading System Sheets"], answer: 0 }
      ]
    };
    this.categoryKeys = Object.keys(this.categories);
  }
  create() {
    if (this.video) {
      this.video.stop();
      this.video.destroy();
    }

    this.video = this.add.video(400, 300, 'bgVideo').setOrigin(0.5).setDisplaySize(200, 300);
    this.video.play(true);

    if (!this.bgMusic || !this.bgMusic.isPlaying) {
      this.bgMusic = this.sound.add('bgMusic', { loop: true, volume: 0.4 });
      this.bgMusic.play();
    }

    this.add.text(400, 50, "Select a Question Category", {
      fontSize: '32px',
      fill: '#ffff00',
      fontStyle: 'bold',
      stroke: '#000',
      strokeThickness: 4
    }).setOrigin(0.5);

    this.optionTexts = [];
    this.categoryKeys.forEach((cat, index) => {
      let option = this.add.text(400, 150 + index * 60, cat, {
        fontSize: '28px',
        fill: '#00ff00',
        fontStyle: 'bold',
        backgroundColor: '#000000aa',
        padding: { x: 10, y: 5 }
      }).setOrigin(0.5).setInteractive();

      option.on('pointerover', () => option.setStyle({ fill: '#ffff00', backgroundColor: '#333333aa' }));
      option.on('pointerout', () => option.setStyle({ fill: '#00ff00', backgroundColor: '#000000aa' }));

      option.on('pointerdown', () => {
        if (this.video) this.video.stop();
        this.scene.start('QuizScene', {
          category: cat,
          questions: this.categories[cat],
          bgMusic: this.bgMusic
        });
      });

      this.optionTexts.push(option);
    });
  }
}

class QuizScene extends Phaser.Scene {
  constructor() { super('QuizScene'); }
  init(data) {
    this.questions = data.questions || [];
    this.category = data.category || "Unknown";
    this.bgMusic = data.bgMusic;
  }
  create() {
    this.bgImage = this.add.image(400, 240, 'questionBg').setOrigin(0.5, 0.5);

    this.bgImage.setDepth(-1);

    // Set light background for quiz screen
    this.cameras.main.setBackgroundColor('#f0f0f0');

    this.score = 0;
    this.currentQuestionIndex = 0;
    this.choiceTexts = [];

    this.catTitle = this.add.text(400, 30, `Category: ${this.category}`, {
      fontSize: '28px',
      fill: '#333333',
      fontStyle: 'bold',
      stroke: '#fff',
      strokeThickness: 3
    }).setOrigin(0.5);

    if (this.bgMusic) this.bgMusic.setVolume(0.25);

    this.showQuestion();
  }
  showQuestion() {
    if (this.currentQuestionIndex >= this.questions.length) {
      this.showFinalScore();
      return;
    }
    const q = this.questions[this.currentQuestionIndex];

    if (this.questionText) this.questionText.destroy();
    this.choiceTexts.forEach(c => c.destroy());
    this.choiceTexts = [];

    this.questionText = this.add.text(50, 360, q.question, {
      fontSize: '24px',
      fill: '#000000',
      wordWrap: { width: 700 }
    });

    q.choices.forEach((choice, i) => {
      const choiceText = this.add.text(50, 420 + i * 48, choice, {
        fontSize: '22px',
        fill: '#000000',
        backgroundColor: '#dddddd',
        padding: { x: 8, y: 5 },
        wordWrap: { width: 700 }
      }).setInteractive();

      choiceText.on('pointerover', () => choiceText.setStyle({ fill: '#ffffff', backgroundColor: '#666666' }));
      choiceText.on('pointerout', () => choiceText.setStyle({ fill: '#000000', backgroundColor: '#dddddd' }));

      choiceText.on('pointerdown', () => {
        if (i === q.answer) {
          this.score++;
          alert('Correct!');
        } else {
          alert('Wrong answer.');
        }
        this.currentQuestionIndex++;
        this.showQuestion();
      });

      this.choiceTexts.push(choiceText);
    });
  }
  showFinalScore() {
    this.scene.start('GameOverScene', { score: this.score, bgMusic: this.bgMusic });
  }
}

class GameOverScene extends Phaser.Scene {
  constructor() { super('GameOverScene'); }
  init(data) {
    this.finalScore = data.score || 0;
    this.bgMusic = data.bgMusic || null;
  }
  create() {
    if (this.bgMusic && this.bgMusic.isPlaying) this.bgMusic.stop();

    this.gifElement = this.add.dom(400, 250).createFromHTML(`
      <img src="assets/giphy.gif" alt="Game Over Animation" style="width:400px; height:300px;" />
    `);

    this.add.text(400, 420, `Your Score: ${this.finalScore}`, {
      fontSize: '40px',
      fill: '#ffffff',
      fontStyle: 'bold',
      stroke: '#000',
      strokeThickness: 5
    }).setOrigin(0.5);

    this.sound.play('gameOverSound');

    this.add.text(400, 520, 'Game Over!', {
      fontSize: '48px',
      fill: '#ff0000',
      fontStyle: 'bold',
      stroke: '#000',
      strokeThickness: 5
    }).setOrigin(0.5);

    let homeBtn = this.add.text(400, 580, 'Go Back Home', {
      fontSize: '32px',
      fill: '#00ff00',
      backgroundColor: '#000',
      padding: { x: 20, y: 10 }
    })
      .setOrigin(0.5)
      .setInteractive();

    homeBtn.on('pointerover', () => homeBtn.setStyle({ fill: '#ffff00' }));
    homeBtn.on('pointerout', () => homeBtn.setStyle({ fill: '#00ff00' }));
    homeBtn.on('pointerdown', () => {
      this.sound.stopAll();
      if (this.gifElement) this.gifElement.destroy();
      this.scene.start('CategoryScene');
    });
  }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  scene: [BootScene, CategoryScene, QuizScene, GameOverScene],
  audio: { disableWebAudio: false },
  backgroundColor: '#111',
  dom: { createContainer: true }
};

const game = new Phaser.Game(config);
