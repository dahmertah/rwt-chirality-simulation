// Δ-Λ Intelligence Simulation Engine
// Based on RWT Chirality Research

class DeltaLambdaIntelligence {
    constructor() {
        this.particles = [];
        this.memoryTrails = [];
        this.tensionFields = [];
        this.currentMode = 'observe';
        this.simulationTime = 0;
        this.coherence = 0.85;
        this.chiralityRatio = 0.673;
        this.deltaState = 'Ω';
        this.lambdaLevel = 0.42;
        
        this.settings = {
            showMemory: true,
            enableMutation: true,
            showTension: true,
            particleCount: 50,
            mutationRate: 0.01,
            tensionDecay: 0.98
        };
        
        this.init();
    }
    
    init() {
        this.setupCanvas();
        this.createInitialParticles();
        this.setupEventListeners();
        this.startSimulation();
    }
    
    setupCanvas() {
        this.canvas = createCanvas(windowWidth - 320, windowHeight - 120);
        this.canvas.parent('simulationCanvas');
        this.canvas.style('display', 'block');
    }
    
    createInitialParticles() {
        let glyphs = ['Δ', 'Ω', 'Ψ', 'Φ', 'Σ', 'Π', 'Θ', 'Λ'];
        for (let i = 0; i < this.settings.particleCount; i++) {
            this.particles.push(new SymbolicParticle(
                random(width),
                random(height),
                random(glyphs),
                random() > 0.5 ? 'left' : 'right'
            ));
        }
    }
    
    setupEventListeners() {
        // Mode buttons
        document.getElementById('observeMode').addEventListener('click', () => this.setMode('observe'));
        document.getElementById('induceMode').addEventListener('click', () => this.setMode('induce'));
        document.getElementById('symbolMode').addEventListener('click', () => this.setMode('symbol'));
        
        // Control checkboxes
        document.getElementById('showMemory').addEventListener('change', (e) => {
            this.settings.showMemory = e.target.checked;
        });
        
        document.getElementById('enableMutation').addEventListener('change', (e) => {
            this.settings.enableMutation = e.target.checked;
        });
        
        document.getElementById('showTension').addEventListener('change', (e) => {
            this.settings.showTension = e.target.checked;
        });
        
        // Canvas interaction
        this.canvas.mousePressed(() => this.handleMousePress());
        this.canvas.mouseMoved(() => this.handleMouseMove());
        
        // Window resize
        window.addEventListener('resize', () => this.handleResize());
    }
    
    setMode(mode) {
        this.currentMode = mode;
        
        // Update button states
        document.querySelectorAll('[id$="Mode"]').forEach(btn => {
            btn.classList.remove('mode-active');
        });
        document.getElementById(mode + 'Mode').classList.add('mode-active');
        
        // Mode-specific behaviors
        switch(mode) {
            case 'observe':
                this.startAutonomousEvolution();
                break;
            case 'induce':
                this.enableUserInteraction();
                break;
            case 'symbol':
                this.showSymbolicTransitions();
                break;
        }
    }
    
    startSimulation() {
        this.updateLoop();
    }
    
    updateLoop() {
        this.update();
        this.draw();
        this.updateUI();
        requestAnimationFrame(() => this.updateLoop());
    }
    
    update() {
        this.simulationTime += 0.016; // ~60fps
        
        // Update particles
        this.particles.forEach(particle => {
            particle.update(this.simulationTime, this.particles);
            
            // Mutation logic
            if (this.settings.enableMutation && random() < this.settings.mutationRate) {
                particle.mutate();
            }
        });
        
        // Update tension fields
        this.tensionFields = this.tensionFields.filter(field => {
            field.update();
            return field.intensity > 0.1;
        });
        
        // Update memory trails
        this.memoryTrails = this.memoryTrails.filter(trail => {
            trail.update();
            return trail.opacity > 0.1;
        });
        
        // Calculate global metrics
        this.updateMetrics();
    }
    
    draw() {
        background(0);
        
        // Draw tension field lines
        if (this.settings.showTension) {
            this.drawTensionFields();
        }
        
        // Draw memory trails
        if (this.settings.showMemory) {
            this.drawMemoryTrails();
        }
        
        // Draw particles
        this.particles.forEach(particle => {
            particle.draw();
        });
        
        // Draw field connections
        this.drawFieldConnections();
    }
    
    drawTensionFields() {
        stroke(255, 215, 0, 50);
        strokeWeight(1);
        noFill();
        
        for (let x = 0; x < width; x += 50) {
            for (let y = 0; y < height; y += 50) {
                let tension = this.calculateTensionAt(x, y);
                if (tension > 0.1) {
                    let size = tension * 20;
                    ellipse(x, y, size, size);
                }
            }
        }
    }
    
    drawMemoryTrails() {
        this.memoryTrails.forEach(trail => {
            trail.draw();
        });
    }
    
    drawFieldConnections() {
        stroke(255, 215, 0, 30);
        strokeWeight(0.5);
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                let p1 = this.particles[i];
                let p2 = this.particles[j];
                let distance = dist(p1.x, p1.y, p2.x, p2.y);
                
                if (distance < 100) {
                    let opacity = map(distance, 0, 100, 0.3, 0);
                    stroke(255, 215, 0, opacity * 255);
                    line(p1.x, p1.y, p2.x, p2.y);
                }
            }
        }
    }
    
    calculateTensionAt(x, y) {
        let tension = 0;
        this.particles.forEach(particle => {
            let distance = dist(x, y, particle.x, particle.y);
            if (distance < 150) {
                tension += (150 - distance) / 150 * particle.lambdaLevel;
            }
        });
        return tension;
    }
    
    updateMetrics() {
        // Calculate coherence
        let totalConnections = 0;
        let activeConnections = 0;
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                let distance = dist(this.particles[i].x, this.particles[i].y, 
                                 this.particles[j].x, this.particles[j].y);
                if (distance < 100) {
                    totalConnections++;
                    if (distance < 80) activeConnections++;
                }
            }
        }
        
        this.coherence = totalConnections > 0 ? activeConnections / totalConnections : 0;
        
        // Calculate chirality ratio
        let leftHanded = this.particles.filter(p => p.chirality === 'left').length;
        this.chiralityRatio = this.particles.length > 0 ? leftHanded / this.particles.length : 0.5;
        
        // Update delta state (most common glyph)
        let glyphCounts = {};
        this.particles.forEach(p => {
            glyphCounts[p.glyph] = (glyphCounts[p.glyph] || 0) + 1;
        });
        
        let maxGlyph = Object.keys(glyphCounts).reduce((a, b) => 
            glyphCounts[a] > glyphCounts[b] ? a : b, 'Δ');
        this.deltaState = maxGlyph;
        
        // Calculate lambda level
        this.lambdaLevel = this.particles.reduce((sum, p) => sum + p.lambdaLevel, 0) / this.particles.length;
    }
    
    updateUI() {
        // Update real-time values
        document.getElementById('coherenceValue').textContent = this.coherence.toFixed(3);
        document.getElementById('chiralityValue').textContent = (this.chiralityRatio * 100).toFixed(1) + '%';
        document.getElementById('deltaValue').textContent = this.deltaState;
        document.getElementById('lambdaValue').textContent = this.lambdaLevel.toFixed(3);
        
        // Update chirality distribution
        let leftCount = this.particles.filter(p => p.chirality === 'left').length;
        let rightCount = this.particles.length - leftCount;
        
        document.getElementById('leftChirality').textContent = 
            (leftCount / this.particles.length * 100).toFixed(1) + '%';
        document.getElementById('rightChirality').textContent = 
            (rightCount / this.particles.length * 100).toFixed(1) + '%';
        
        // Update evolution log (simplified)
        if (this.simulationTime % 2 < 0.016) { // Every 2 seconds
            this.addEvolutionLogEntry();
        }
    }
    
    addEvolutionLogEntry() {
        let log = document.getElementById('evolutionLog');
        let entry = document.createElement('div');
        entry.className = 'text-green-400';
        let glyphs = ['Δ', 'Ω', 'Ψ', 'Φ', 'Σ', 'Π', 'Θ', 'Λ'];
        entry.textContent = `${this.deltaState} → ${random(glyphs)} (t=${this.simulationTime.toFixed(1)}s)`;
        
        log.insertBefore(entry, log.firstChild);
        
        // Keep only last 10 entries
        while (log.children.length > 10) {
            log.removeChild(log.lastChild);
        }
    }
    
    handleMousePress() {
        if (this.currentMode === 'induce') {
            this.createPerturbation(mouseX, mouseY);
        }
    }
    
    handleMouseMove() {
        if (this.currentMode === 'induce') {
            // Create subtle tension field around mouse
            this.tensionFields.push(new TensionField(mouseX, mouseY, 0.3));
        }
    }
    
    createPerturbation(x, y) {
        // Create new particle at click location
        let glyphs = ['Δ', 'Ω', 'Ψ', 'Φ', 'Σ', 'Π', 'Θ', 'Λ'];
        let newParticle = new SymbolicParticle(x, y, random(glyphs), random() > 0.5 ? 'left' : 'right');
        this.particles.push(newParticle);
        
        // Create tension field
        this.tensionFields.push(new TensionField(x, y, 1.0));
        
        // Create memory trail
        this.memoryTrails.push(new MemoryTrail(x, y, newParticle.glyph));
    }
    
    startAutonomousEvolution() {
        // Autonomous evolution logic
        setInterval(() => {
            if (this.currentMode === 'observe') {
                // Random mutations and evolutions
                if (random() < 0.1) {
                    let particle = random(this.particles);
                    if (particle) particle.evolve();
                }
            }
        }, 2000);
    }
    
    enableUserInteraction() {
        // User interaction is handled by mouse events
    }
    
    showSymbolicTransitions() {
        // Enhanced symbolic visualization
        this.particles.forEach(particle => {
            particle.showSymbolicState = true;
        });
    }
    
    handleResize() {
        resizeCanvas(windowWidth - 320, windowHeight - 120);
    }
}

// Symbolic Particle Class
class SymbolicParticle {
    constructor(x, y, glyph, chirality) {
        this.x = x;
        this.y = y;
        this.vx = random(-1, 1);
        this.vy = random(-1, 1);
        this.glyph = glyph;
        this.chirality = chirality; // 'left' or 'right'
        this.lambdaLevel = random(0.1, 0.9);
        this.age = 0;
        this.showSymbolicState = false;
        this.memory = [];
    }
    
    update(time, particles) {
        this.age += 0.016;
        
        // Movement
        this.x += this.vx;
        this.y += this.vy;
        
        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
        
        // Interaction with other particles
        particles.forEach(other => {
            if (other !== this) {
                let distance = dist(this.x, this.y, other.x, other.y);
                if (distance < 50) {
                    // Repulsion
                    let angle = atan2(this.y - other.y, this.x - other.x);
                    this.vx += cos(angle) * 0.1;
                    this.vy += sin(angle) * 0.1;
                }
            }
        });
        
        // Chirality influence
        if (this.chirality === 'left') {
            this.vx += sin(time) * 0.01;
        } else {
            this.vx -= sin(time) * 0.01;
        }
        
        // Lambda level fluctuation
        this.lambdaLevel += random(-0.01, 0.01);
        this.lambdaLevel = constrain(this.lambdaLevel, 0.1, 0.9);
        
        // Add to memory
        this.memory.push({x: this.x, y: this.y, glyph: this.glyph, time: time});
        if (this.memory.length > 20) this.memory.shift();
    }
    
    draw() {
        push();
        
        // Draw particle
        let particleColor = this.chirality === 'left' ? color(79, 195, 247) : color(76, 175, 80);
        fill(particleColor);
        noStroke();
        ellipse(this.x, this.y, 8, 8);
        
        // Draw glyph
        fill(255, 215, 0);
        textAlign(CENTER, CENTER);
        textSize(12);
        text(this.glyph, this.x, this.y);
        
        // Draw chirality indicator
        stroke(particleColor);
        noFill();
        let indicatorSize = 15;
        if (this.chirality === 'left') {
            arc(this.x, this.y, indicatorSize, indicatorSize, -PI/4, PI/4);
        } else {
            arc(this.x, this.y, indicatorSize, indicatorSize, 3*PI/4, 5*PI/4);
        }
        
        // Draw lambda level indicator
        if (this.lambdaLevel > 0.7) {
            stroke(255, 215, 0, 100);
            strokeWeight(2);
            noFill();
            ellipse(this.x, this.y, 20 + this.lambdaLevel * 10, 20 + this.lambdaLevel * 10);
        }
        
        pop();
    }
    
    mutate() {
        // Glyph mutation
        let glyphs = ['Δ', 'Ω', 'Ψ', 'Φ', 'Σ', 'Π', 'Θ', 'Λ'];
        let newGlyph = random(glyphs);
        if (newGlyph !== this.glyph) {
            this.glyph = newGlyph;
        }
        
        // Chirality flip (rare)
        if (random() < 0.1) {
            this.chirality = this.chirality === 'left' ? 'right' : 'left';
        }
    }
    
    evolve() {
        // Evolution to next glyph in sequence
        let glyphs = ['Δ', 'Ω', 'Ψ', 'Φ', 'Σ', 'Π', 'Θ', 'Λ'];
        let glyphIndex = glyphs.indexOf(this.glyph);
        let nextIndex = (glyphIndex + 1) % glyphs.length;
        this.glyph = glyphs[nextIndex];
    }
}

// Tension Field Class
class TensionField {
    constructor(x, y, intensity) {
        this.x = x;
        this.y = y;
        this.intensity = intensity;
        this.maxIntensity = intensity;
        this.age = 0;
    }
    
    update() {
        this.age += 0.016;
        this.intensity = this.maxIntensity * exp(-this.age * 2);
    }
    
    draw() {
        if (this.intensity > 0.1) {
            stroke(255, 215, 0, this.intensity * 100);
            strokeWeight(this.intensity * 3);
            noFill();
            ellipse(this.x, this.y, this.intensity * 50, this.intensity * 50);
        }
    }
}

// Memory Trail Class
class MemoryTrail {
    constructor(x, y, glyph) {
        this.x = x;
        this.y = y;
        this.glyph = glyph;
        this.opacity = 1.0;
        this.age = 0;
    }
    
    update() {
        this.age += 0.016;
        this.opacity = exp(-this.age * 0.5);
    }
    
    draw() {
        if (this.opacity > 0.1) {
            fill(255, 215, 0, this.opacity * 100);
            noStroke();
            textAlign(CENTER, CENTER);
            textSize(16);
            text(this.glyph, this.x, this.y);
        }
    }
}

// Initialize simulation when page loads
let simulation;

function setup() {
    try {
        simulation = new DeltaLambdaIntelligence();
        console.log('Δ-Λ Intelligence Simulation initialized successfully');
    } catch (error) {
        console.error('Failed to initialize simulation:', error);
    }
}

function draw() {
    // Main draw loop is handled by the simulation class
}

// Error handling for p5.js
function windowResized() {
    if (simulation && simulation.handleResize) {
        simulation.handleResize();
    }
} 