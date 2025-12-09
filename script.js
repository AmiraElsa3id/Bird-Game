class Bird {
    constructor() {
        this.element = null;
        this.isAlive = true;
        this.currentInterval = null;
        this.createBirdElement();
        this.move();
    }

    createBirdElement() {
        this.element = document.createElement("img");
        this.element.src = "./images/why.gif";
        this.element.style.position = "absolute";
        this.element.style.top = Math.random() * (window.innerHeight - 100) + "px";
        this.element.style.cursor = "crosshair";     
        
        // Random size between 50px and 150px
        const randomSize = Math.floor(Math.random() * 100) + 50;
        this.element.style.width = randomSize + "px";
        this.element.style.height = "auto";
        
        // Add click event listener
        this.element.addEventListener("click", () => this.shoot(),{once:true});
        
        document.body.appendChild(this.element);
    }

    randomDirection() {
        return Math.random() < 0.5 ? -1 : 1;
    }

    move() {
        if (!this.isAlive) return;
        
        const direction = this.randomDirection();
        if (direction === -1) {
            this.moveLeftToRight(0);
        } else {
            this.moveRightToLeft(0);
        }
    }

    moveRightToLeft(start) {
        if (!this.isAlive) return;
        
        this.element.style.transform = "rotateY(180deg)";
        this.element.style.left = "auto";
        this.element.style.right = start + "px";
        
        this.currentInterval = setInterval(() => {
            if (!this.isAlive) {
                clearInterval(this.currentInterval);
                return;
            }
            
            start++;
            this.element.style.right = start + "px";
            
            if (start >= window.innerWidth - this.element.offsetWidth) {
                clearInterval(this.currentInterval);
                this.moveLeftToRight(0);
            }
        }, 10);
    }

    moveLeftToRight(start) {
        if (!this.isAlive) return;
        
        this.element.style.transform = "rotateY(0deg)";
        this.element.style.right = "auto";
        this.element.style.left = start + "px";
        
        this.currentInterval = setInterval(() => {
            if (!this.isAlive) {
                clearInterval(this.currentInterval);
                return;
            }
            
            start++;
            this.element.style.left = start + "px";
            
            if (start >= window.innerWidth - this.element.offsetWidth) {
                clearInterval(this.currentInterval);
                this.moveRightToLeft(0);
            }
        }, 10);
    }

    shoot() {
        if (!this.isAlive) return;
        
        // Mark bird as dead
        this.isAlive = false;
        // Clear movement interval
        if (this.currentInterval) {
            clearInterval(this.currentInterval);
        }
       
        // Change to dead bird image
        this.element.src = "./images/dead-bird.webp"; 
        this.element.style.transform = "rotate(90deg)";
        
        // Animate falling down
        this.fall();
    }

    fall() {
        const currentTop = parseInt(this.element.style.top);
        const groundLevel = window.innerHeight - this.element.offsetHeight;
        let fallingPosition = currentTop;
        
        const fallInterval = setInterval(() => {
            fallingPosition += 5; // Falling speed
            this.element.style.top = fallingPosition + "px";
            
            // Stop when reaching the ground
            if (fallingPosition >= groundLevel) {
                clearInterval(fallInterval);
                this.element.style.top = groundLevel + "px";
                
                //  Remove bird after a delay
                setTimeout(() => {
                    this.remove();
                }, 2000);
            }
        }, 20);
    }

    remove() {
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
}

// Game Manager Class
class BirdGame {
    constructor() {
        this.birds = [];
        this.score = 0;
        this.createScoreBoard();
    }

    createScoreBoard() {
        const scoreBoard = document.querySelector("#scoreBoard");
        scoreBoard.textContent = `Score: ${this.score}`;
    }

    updateScore() {
        this.score++;
        scoreBoard.textContent = `Score: ${this.score}`;
    }

    spawnBird() {
        const bird = new Bird();
        this.birds.push(bird);
        // Override the shoot method to update score
        const originalShoot = bird.shoot.bind(bird);
        bird.shoot = () => {
            originalShoot();
            this.updateScore();
        };
    }

    startGame(birdCount = 3, spawnInterval = 3000) {
        // Spawn initial birds
        for (let i = 0; i < birdCount; i++) {
            setTimeout(() => this.spawnBird(), i * 1000);
        }

        // Continuously spawn new birds
        setInterval(() => {
            if (this.birds.length < 10) { // Max 10 birds on screen
                this.spawnBird();
            }
        }, spawnInterval);
    }
}

// Initialize and start the game
const game = new BirdGame();
game.startGame(3, 4000); // Start with 3 birds, spawn new bird every 4 seconds
