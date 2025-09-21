// 3D Dreamscape Application
class DreamscapeApp {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.canvas = null;
        
        // Terrain and world
        this.terrain = null;
        this.terrainGeometry = null;
        this.terrainMaterial = null;
        this.worldObjects = [];
        this.currentLandscape = 'cyberpunk';
        
        // Audio system
        this.audioContext = null;
        this.currentAudio = null;
        this.audioVolume = 0.5;
        this.currentStation = 0;
        
        // Camera and controls
        this.cameraMode = 'first'; // 'first' or 'third'
        this.cameraTarget = new THREE.Vector3();
        this.cameraOffset = new THREE.Vector3(0, 10, 20);
        this.mouseX = 0;
        this.mouseY = 0;
        this.keys = {};
        this.moveSpeed = 10;
        
        // Performance
        this.fps = 60;
        this.frameCount = 0;
        this.lastTime = 0;
        this.qualityLevel = 'high';
        
        // Terrain presets data
        this.terrainPresets = {
            "cyberpunk": {
                "name": "Cyberpunk City",
                "description": "Futuristic neon-lit cityscape with towering skyscrapers",
                "audioStations": [
                    {"name": "Neon Nights", "genre": "Synthwave", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"},
                    {"name": "Digital Dreams", "genre": "Electronic", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-04.wav"}, 
                    {"name": "Neo Tokyo", "genre": "Synthpop", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-03.wav"}
                ],
                "terrainParams": {
                    "heightScale": 100,
                    "roughness": 0.3,
                    "cityDensity": 0.8,
                    "buildingHeight": 200,
                    "neonIntensity": 1.0
                }
            },
            "forest": {
                "name": "Mystical Forest",
                "description": "Dense magical woodland with ancient trees",
                "audioStations": [
                    {"name": "Forest Whispers", "genre": "Nature Ambient", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"},
                    {"name": "Celtic Woods", "genre": "Celtic", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-04.wav"},
                    {"name": "Enchanted Grove", "genre": "Fantasy Ambient", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-03.wav"}
                ],
                "terrainParams": {
                    "heightScale": 50,
                    "roughness": 0.6,
                    "treeDensity": 0.9,
                    "undergrowth": 0.7,
                    "mysticalLighting": 0.8
                }
            },
            "desert": {
                "name": "Desert Wasteland",
                "description": "Vast sandy dunes with rocky outcroppings",
                "audioStations": [
                    {"name": "Desert Winds", "genre": "Middle Eastern", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"},
                    {"name": "Sahara Dreams", "genre": "Ambient", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-04.wav"},
                    {"name": "Oasis Tales", "genre": "World Music", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-03.wav"}
                ],
                "terrainParams": {
                    "heightScale": 30,
                    "roughness": 0.4,
                    "sandDunes": 0.8,
                    "rockFormations": 0.3,
                    "heatShimmer": 1.0
                }
            },
            "mountains": {
                "name": "Alpine Peaks",
                "description": "Snow-capped mountain ranges with pristine lakes",
                "audioStations": [
                    {"name": "Mountain Echo", "genre": "Orchestral", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"},
                    {"name": "Alpine Serenity", "genre": "Ambient", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-04.wav"},
                    {"name": "Epic Peaks", "genre": "Cinematic", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-03.wav"}
                ],
                "terrainParams": {
                    "heightScale": 300,
                    "roughness": 0.8,
                    "snowLine": 0.6,
                    "lakeFrequency": 0.2,
                    "atmosphericFog": 0.7
                }
            },
            "tropical": {
                "name": "Tropical Paradise",
                "description": "Crystal beaches with swaying palm trees",
                "audioStations": [
                    {"name": "Island Breeze", "genre": "Tropical", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"},
                    {"name": "Caribbean Sunset", "genre": "Reggae Ambient", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-04.wav"},
                    {"name": "Coastal Harmony", "genre": "Ocean Sounds", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-03.wav"}
                ],
                "terrainParams": {
                    "heightScale": 20,
                    "roughness": 0.2,
                    "waterLevel": 0.3,
                    "palmDensity": 0.6,
                    "waveIntensity": 0.8
                }
            },
            "alien": {
                "name": "Alien World",
                "description": "Otherworldly terrain with exotic formations",
                "audioStations": [
                    {"name": "Cosmic Void", "genre": "Sci-Fi Ambient", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"},
                    {"name": "Starlight Echoes", "genre": "Electronic Ambient", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-04.wav"},
                    {"name": "Xenosphere", "genre": "Experimental", "url": "https://www.soundjay.com/misc/sounds/bell-ringing-03.wav"}
                ],
                "terrainParams": {
                    "heightScale": 150,
                    "roughness": 0.9,
                    "alienFlora": 0.7,
                    "crystalFormations": 0.5,
                    "atmosphericColor": [0.2, 0.8, 0.6]
                }
            }
        };
        
        this.init();
    }

    init() {
        try {
            this.showLoading("Initializing 3D engine...");
            
            this.setupRenderer();
            this.setupScene();
            this.setupCamera();
            this.setupLights();
            this.setupControls();
            this.setupUI();
            
            this.showLoading("Generating initial terrain...");
            this.generateTerrain();
            
            this.animate();
            
            // Hide loading screen after a short delay
            setTimeout(() => {
                this.hideLoading();
            }, 1000);
            
        } catch (error) {
            console.error('Initialization error:', error);
            this.hideLoading();
        }
    }

    showLoading(text) {
        const loadingScreen = document.getElementById('loading-screen');
        const loadingText = document.getElementById('loading-text');
        const loadingProgress = document.getElementById('loading-progress');
        
        if (loadingText) loadingText.textContent = text;
        if (loadingScreen) loadingScreen.classList.remove('hidden');
        
        // Simulate progress
        const progress = Math.min(this.frameCount / 100 * 100, 90);
        if (loadingProgress) loadingProgress.style.width = `${progress}%`;
    }

    hideLoading() {
        const loadingScreen = document.getElementById('loading-screen');
        const loadingProgress = document.getElementById('loading-progress');
        
        if (loadingProgress) loadingProgress.style.width = '100%';
        
        setTimeout(() => {
            if (loadingScreen) loadingScreen.classList.add('hidden');
        }, 300);
    }

    setupRenderer() {
        this.canvas = document.getElementById('dreamscape-canvas');
        
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: this.canvas,
            antialias: true,
            alpha: false
        });
        
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.setClearColor(0x87CEEB);
    }

    setupScene() {
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x87CEEB, 0.0008);
        
        // Simple sky color
        this.renderer.setClearColor(0x87CEEB);
    }

    setupCamera() {
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 3000);
        this.camera.position.set(0, 50, 100);
        this.cameraTarget.set(0, 0, 0);
    }

    setupLights() {
        // Directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(100, 200, 100);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 1024;
        directionalLight.shadow.mapSize.height = 1024;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 500;
        directionalLight.shadow.camera.left = -200;
        directionalLight.shadow.camera.right = 200;
        directionalLight.shadow.camera.top = 200;
        directionalLight.shadow.camera.bottom = -200;
        this.scene.add(directionalLight);

        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);
    }

    setupControls() {
        // Mouse controls
        document.addEventListener('mousemove', (event) => {
            if (document.pointerLockElement === this.canvas) {
                this.mouseX += event.movementX * 0.002;
                this.mouseY += event.movementY * 0.002;
                this.mouseY = Math.max(-Math.PI/2, Math.min(Math.PI/2, this.mouseY));
            }
        });

        this.canvas.addEventListener('click', () => {
            this.canvas.requestPointerLock();
        });

        // Keyboard controls
        document.addEventListener('keydown', (event) => {
            this.keys[event.code] = true;
        });

        document.addEventListener('keyup', (event) => {
            this.keys[event.code] = false;
        });

        // Window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    setupUI() {
        // Landscape selector
        const landscapeSelect = document.getElementById('landscape-type');
        landscapeSelect.addEventListener('change', (e) => {
            this.currentLandscape = e.target.value;
            this.updateRadioStations();
            this.generateTerrain();
        });

        // Sliders
        const sliders = ['height-scale', 'roughness', 'detail-level', 'density'];
        sliders.forEach(sliderId => {
            const slider = document.getElementById(sliderId);
            const valueSpan = document.getElementById(sliderId + '-value');
            
            if (slider && valueSpan) {
                slider.addEventListener('input', (e) => {
                    const value = parseFloat(e.target.value);
                    valueSpan.textContent = value;
                    this.updateTerrain();
                });
            }
        });

        // Generate button
        document.getElementById('generate-btn').addEventListener('click', () => {
            this.generateTerrain();
        });

        // Camera mode
        document.getElementById('camera-mode').addEventListener('click', () => {
            this.toggleCameraMode();
        });

        // Reset camera
        document.getElementById('reset-camera').addEventListener('click', () => {
            this.resetCamera();
        });

        // Radio controls
        this.setupRadioControls();

        // Controls help
        const controlsToggle = document.getElementById('controls-toggle');
        const controlsContent = document.getElementById('controls-content');
        controlsToggle.addEventListener('click', () => {
            controlsContent.classList.toggle('visible');
        });

        // Save/Load
        document.getElementById('save-config').addEventListener('click', () => {
            this.saveConfiguration();
        });

        document.getElementById('load-config').addEventListener('click', () => {
            this.loadConfiguration();
        });

        // Initialize radio stations
        this.updateRadioStations();
    }

    setupRadioControls() {
        const radioToggle = document.getElementById('radio-toggle');
        const radioContent = document.getElementById('radio-content');
        const playPauseBtn = document.getElementById('play-pause');
        const nextTrackBtn = document.getElementById('next-track');
        const prevTrackBtn = document.getElementById('prev-track');
        const volumeSlider = document.getElementById('volume-slider');
        const stationSelect = document.getElementById('radio-station');

        radioToggle.addEventListener('click', () => {
            radioContent.classList.toggle('collapsed');
        });

        playPauseBtn.addEventListener('click', () => {
            this.toggleAudio();
        });

        nextTrackBtn.addEventListener('click', () => {
            this.nextStation();
        });

        prevTrackBtn.addEventListener('click', () => {
            this.previousStation();
        });

        volumeSlider.addEventListener('input', (e) => {
            this.setVolume(parseFloat(e.target.value));
        });

        stationSelect.addEventListener('change', (e) => {
            if (e.target.value) {
                this.playStation(parseInt(e.target.value));
            }
        });
    }

    updateRadioStations() {
        const stationSelect = document.getElementById('radio-station');
        const preset = this.terrainPresets[this.currentLandscape];
        
        stationSelect.innerHTML = '<option value="">Select Station</option>';
        
        preset.audioStations.forEach((station, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `${station.name} - ${station.genre}`;
            stationSelect.appendChild(option);
        });
    }

    // Simple noise function
    noise(x, y) {
        const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        return (n - Math.floor(n)) * 2 - 1;
    }

    generateTerrain() {
        this.showLoading("Generating terrain...");
        
        // Clear existing terrain
        if (this.terrain) {
            this.scene.remove(this.terrain);
        }
        
        // Clear world objects
        this.worldObjects.forEach(obj => {
            this.scene.remove(obj);
        });
        this.worldObjects = [];

        const size = 128;
        const scale = 1000;
        const preset = this.terrainPresets[this.currentLandscape];
        
        // Generate height map
        const heightMap = this.generateHeightMap(size, preset.terrainParams);
        
        // Create terrain geometry
        const geometry = new THREE.PlaneGeometry(scale, scale, size - 1, size - 1);
        const vertices = geometry.attributes.position.array;
        
        for (let i = 0; i < vertices.length; i += 3) {
            const x = Math.floor((i / 3) % size);
            const z = Math.floor((i / 3) / size);
            vertices[i + 1] = heightMap[z * size + x];
        }
        
        geometry.attributes.position.needsUpdate = true;
        geometry.computeVertexNormals();

        // Create material based on landscape type
        const material = this.createTerrainMaterial(this.currentLandscape);
        
        this.terrain = new THREE.Mesh(geometry, material);
        this.terrain.rotation.x = -Math.PI / 2;
        this.terrain.receiveShadow = true;
        this.scene.add(this.terrain);

        // Add landscape-specific objects
        this.addLandscapeObjects(this.currentLandscape, heightMap, size, scale);
        
        // Update lighting based on landscape
        this.updateLighting(this.currentLandscape);
        
        this.hideLoading();
    }

    generateHeightMap(size, params) {
        const heightMap = new Float32Array(size * size);
        const heightScale = document.getElementById('height-scale').value || params.heightScale;
        const roughness = document.getElementById('roughness').value || params.roughness;
        
        for (let z = 0; z < size; z++) {
            for (let x = 0; x < size; x++) {
                const nx = (x / size) * 8;
                const nz = (z / size) * 8;
                
                let height = 0;
                let amplitude = 1;
                let frequency = 0.01;
                
                // Multiple octaves of noise
                for (let i = 0; i < 4; i++) {
                    height += this.noise(nx * frequency, nz * frequency) * amplitude;
                    amplitude *= roughness;
                    frequency *= 2;
                }
                
                height = (height + 1) * 0.5 * heightScale;
                heightMap[z * size + x] = Math.max(0, height);
            }
        }
        
        return heightMap;
    }

    createTerrainMaterial(landscapeType) {
        const materials = {
            cyberpunk: new THREE.MeshLambertMaterial({
                color: 0x333333
            }),
            forest: new THREE.MeshLambertMaterial({
                color: 0x2d5016
            }),
            desert: new THREE.MeshLambertMaterial({
                color: 0xc2b280
            }),
            mountains: new THREE.MeshLambertMaterial({
                color: 0x8B7355
            }),
            tropical: new THREE.MeshLambertMaterial({
                color: 0xF4A460
            }),
            alien: new THREE.MeshLambertMaterial({
                color: 0x6a0dad,
                emissive: 0x330066,
                emissiveIntensity: 0.2
            })
        };
        
        return materials[landscapeType] || materials.forest;
    }

    addLandscapeObjects(landscapeType, heightMap, mapSize, scale) {
        const density = document.getElementById('density').value || 0.6;
        const objectCount = Math.floor(200 * density);
        
        switch (landscapeType) {
            case 'cyberpunk':
                this.addCyberpunkCity(objectCount);
                break;
            case 'forest':
                this.addForestObjects(heightMap, mapSize, scale, objectCount);
                break;
            case 'desert':
                this.addDesertObjects(heightMap, mapSize, scale, objectCount);
                break;
            case 'mountains':
                this.addMountainObjects(heightMap, mapSize, scale, objectCount);
                break;
            case 'tropical':
                this.addTropicalObjects(heightMap, mapSize, scale, objectCount);
                break;
            case 'alien':
                this.addAlienObjects(heightMap, mapSize, scale, objectCount);
                break;
        }
    }

    addCyberpunkCity(count) {
        const buildingGeometry = new THREE.BoxGeometry(10, 50, 10);
        const buildingMaterial = new THREE.MeshLambertMaterial({ color: 0x333333 });

        for (let i = 0; i < count; i++) {
            const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
            
            building.position.x = (Math.random() - 0.5) * 800;
            building.position.z = (Math.random() - 0.5) * 800;
            building.position.y = Math.random() * 100 + 25;
            building.scale.y = Math.random() * 3 + 1;
            building.castShadow = true;
            
            this.scene.add(building);
            this.worldObjects.push(building);

            // Add neon lights
            if (Math.random() < 0.3) {
                const light = new THREE.PointLight(
                    Math.random() < 0.5 ? 0x00ffff : 0xff00ff,
                    1,
                    100
                );
                light.position.copy(building.position);
                light.position.y += building.scale.y * 25;
                this.scene.add(light);
                this.worldObjects.push(light);
            }
        }
    }

    addForestObjects(heightMap, mapSize, scale, count) {
        const treeGeometry = new THREE.ConeGeometry(5, 25, 8);
        const treeMaterial = new THREE.MeshLambertMaterial({ color: 0x0f5132 });

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * scale;
            const z = (Math.random() - 0.5) * scale;
            const mapX = Math.floor(((x + scale/2) / scale) * mapSize);
            const mapZ = Math.floor(((z + scale/2) / scale) * mapSize);
            const height = heightMap[mapZ * mapSize + mapX] || 0;

            const tree = new THREE.Mesh(treeGeometry, treeMaterial);
            tree.position.set(x, height + 12, z);
            tree.scale.setScalar(Math.random() * 0.8 + 0.6);
            tree.castShadow = true;
            this.scene.add(tree);
            this.worldObjects.push(tree);
        }
    }

    addDesertObjects(heightMap, mapSize, scale, count) {
        const rockGeometry = new THREE.DodecahedronGeometry(3);
        const rockMaterial = new THREE.MeshLambertMaterial({ color: 0x8b7355 });

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * scale;
            const z = (Math.random() - 0.5) * scale;
            const mapX = Math.floor(((x + scale/2) / scale) * mapSize);
            const mapZ = Math.floor(((z + scale/2) / scale) * mapSize);
            const height = heightMap[mapZ * mapSize + mapX] || 0;

            const rock = new THREE.Mesh(rockGeometry, rockMaterial);
            rock.position.set(x, height + 3, z);
            rock.scale.setScalar(Math.random() * 2 + 0.5);
            rock.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            rock.castShadow = true;
            this.scene.add(rock);
            this.worldObjects.push(rock);
        }
    }

    addMountainObjects(heightMap, mapSize, scale, count) {
        const rockGeometry = new THREE.OctahedronGeometry(4);
        const rockMaterial = new THREE.MeshLambertMaterial({ color: 0x696969 });

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * scale;
            const z = (Math.random() - 0.5) * scale;
            const mapX = Math.floor(((x + scale/2) / scale) * mapSize);
            const mapZ = Math.floor(((z + scale/2) / scale) * mapSize);
            const height = heightMap[mapZ * mapSize + mapX] || 0;

            const rock = new THREE.Mesh(rockGeometry, rockMaterial);
            rock.position.set(x, height + 4, z);
            rock.scale.setScalar(Math.random() * 1.5 + 0.5);
            rock.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            rock.castShadow = true;
            this.scene.add(rock);
            this.worldObjects.push(rock);
        }
    }

    addTropicalObjects(heightMap, mapSize, scale, count) {
        const palmGeometry = new THREE.CylinderGeometry(1, 1.5, 20);
        const palmMaterial = new THREE.MeshLambertMaterial({ color: 0x8b4513 });

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * scale;
            const z = (Math.random() - 0.5) * scale;
            const mapX = Math.floor(((x + scale/2) / scale) * mapSize);
            const mapZ = Math.floor(((z + scale/2) / scale) * mapSize);
            const height = heightMap[mapZ * mapSize + mapX] || 0;

            const palm = new THREE.Mesh(palmGeometry, palmMaterial);
            palm.position.set(x, height + 10, z);
            palm.castShadow = true;
            this.scene.add(palm);
            this.worldObjects.push(palm);
        }
    }

    addAlienObjects(heightMap, mapSize, scale, count) {
        const crystalGeometry = new THREE.OctahedronGeometry(6);
        const crystalMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x9932cc,
            emissive: 0x4b0082,
            emissiveIntensity: 0.3
        });

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * scale;
            const z = (Math.random() - 0.5) * scale;
            const mapX = Math.floor(((x + scale/2) / scale) * mapSize);
            const mapZ = Math.floor(((z + scale/2) / scale) * mapSize);
            const height = heightMap[mapZ * mapSize + mapX] || 0;

            const crystal = new THREE.Mesh(crystalGeometry, crystalMaterial);
            crystal.position.set(x, height + 6, z);
            crystal.scale.setScalar(Math.random() * 1.5 + 0.5);
            crystal.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            crystal.castShadow = true;
            this.scene.add(crystal);
            this.worldObjects.push(crystal);
        }
    }

    updateLighting(landscapeType) {
        // Update fog based on landscape
        const lightingPresets = {
            cyberpunk: { fog: 0x1a1a2e, fogDensity: 0.001 },
            forest: { fog: 0x2d5016, fogDensity: 0.0015 },
            desert: { fog: 0xffd700, fogDensity: 0.0005 },
            mountains: { fog: 0x87ceeb, fogDensity: 0.0008 },
            tropical: { fog: 0x00ced1, fogDensity: 0.0006 },
            alien: { fog: 0x4b0082, fogDensity: 0.001 }
        };

        const preset = lightingPresets[landscapeType];
        if (preset) {
            this.scene.fog.color.setHex(preset.fog);
            this.scene.fog.density = preset.fogDensity;
            this.renderer.setClearColor(preset.fog);
        }
    }

    updateTerrain() {
        // Debounced terrain update
        clearTimeout(this.updateTerrainTimeout);
        this.updateTerrainTimeout = setTimeout(() => {
            this.generateTerrain();
        }, 500);
    }

    updateCamera() {
        const speed = this.keys['ShiftLeft'] ? this.moveSpeed * 2 : this.moveSpeed;
        const direction = new THREE.Vector3();

        if (this.cameraMode === 'first') {
            // First person camera
            this.camera.rotation.y = this.mouseX;
            this.camera.rotation.x = this.mouseY;

            const forward = new THREE.Vector3(0, 0, -1);
            const right = new THREE.Vector3(1, 0, 0);
            
            forward.applyQuaternion(this.camera.quaternion);
            right.applyQuaternion(this.camera.quaternion);

            if (this.keys['KeyW']) direction.add(forward);
            if (this.keys['KeyS']) direction.sub(forward);
            if (this.keys['KeyA']) direction.sub(right);
            if (this.keys['KeyD']) direction.add(right);
            if (this.keys['Space']) direction.y += 1;
            if (this.keys['ShiftLeft']) direction.y -= 1;

            direction.normalize().multiplyScalar(speed);
            this.camera.position.add(direction);
        }
    }

    toggleCameraMode() {
        this.cameraMode = this.cameraMode === 'first' ? 'third' : 'first';
        const button = document.getElementById('camera-mode');
        button.textContent = this.cameraMode === 'first' ? 'First Person' : 'Third Person';
    }

    resetCamera() {
        this.camera.position.set(0, 50, 100);
        this.cameraTarget.set(0, 0, 0);
        this.mouseX = 0;
        this.mouseY = 0;
    }

    // Audio system methods
    playStation(stationIndex) {
        const preset = this.terrainPresets[this.currentLandscape];
        const station = preset.audioStations[stationIndex];
        
        if (!station) return;

        try {
            // Stop current audio
            if (this.currentAudio) {
                this.currentAudio.pause();
                this.currentAudio = null;
            }

            // Create new audio
            this.currentAudio = new Audio();
            this.currentAudio.crossOrigin = 'anonymous';
            this.currentAudio.volume = this.audioVolume;
            this.currentAudio.loop = true;
            
            // Note: Using placeholder audio for demo
            // In real implementation, these would be actual ambient music files
            this.currentAudio.src = station.url;
            
            this.currentStation = stationIndex;
            
            // Update UI
            document.getElementById('track-info').innerHTML = `
                <div class="track-title">${station.name}</div>
                <div class="track-genre">${station.genre}</div>
            `;
            
            document.getElementById('play-pause').textContent = '⏸️';
            document.getElementById('audio-visualizer').classList.add('playing');
            
            // Handle audio load and play errors gracefully
            this.currentAudio.addEventListener('error', () => {
                console.log('Audio playback simulated (no actual file)');
            });
            
            this.currentAudio.play().catch(() => {
                console.log('Audio playback simulated (no actual file)');
            });
            
        } catch (error) {
            console.log('Audio system demonstration mode');
        }
    }

    toggleAudio() {
        if (!this.currentAudio) {
            const stationSelect = document.getElementById('radio-station');
            if (stationSelect.value) {
                this.playStation(parseInt(stationSelect.value));
            }
            return;
        }

        if (this.currentAudio.paused) {
            this.currentAudio.play().catch(() => {
                console.log('Audio playback simulated');
            });
            document.getElementById('play-pause').textContent = '⏸️';
            document.getElementById('audio-visualizer').classList.add('playing');
        } else {
            this.currentAudio.pause();
            document.getElementById('play-pause').textContent = '▶️';
            document.getElementById('audio-visualizer').classList.remove('playing');
        }
    }

    nextStation() {
        const preset = this.terrainPresets[this.currentLandscape];
        const nextIndex = (this.currentStation + 1) % preset.audioStations.length;
        document.getElementById('radio-station').value = nextIndex;
        this.playStation(nextIndex);
    }

    previousStation() {
        const preset = this.terrainPresets[this.currentLandscape];
        const prevIndex = this.currentStation === 0 ? preset.audioStations.length - 1 : this.currentStation - 1;
        document.getElementById('radio-station').value = prevIndex;
        this.playStation(prevIndex);
    }

    setVolume(volume) {
        this.audioVolume = volume;
        if (this.currentAudio) {
            this.currentAudio.volume = volume;
        }
    }

    // Performance monitoring
    updatePerformanceMonitor() {
        const now = performance.now();
        const delta = now - this.lastTime;
        
        if (delta >= 1000) {
            this.fps = Math.round((this.frameCount * 1000) / delta);
            document.getElementById('fps-display').textContent = this.fps;
            
            this.frameCount = 0;
            this.lastTime = now;
        }
        
        this.frameCount++;
    }

    // Save/Load configuration
    saveConfiguration() {
        const config = {
            landscape: this.currentLandscape,
            heightScale: document.getElementById('height-scale').value,
            roughness: document.getElementById('roughness').value,
            detailLevel: document.getElementById('detail-level').value,
            density: document.getElementById('density').value,
            cameraPosition: this.camera.position.toArray(),
            cameraMode: this.cameraMode
        };
        
        const blob = new Blob([JSON.stringify(config)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dreamscape-config.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    loadConfiguration() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const config = JSON.parse(event.target.result);
                        
                        // Apply configuration
                        document.getElementById('landscape-type').value = config.landscape;
                        document.getElementById('height-scale').value = config.heightScale;
                        document.getElementById('roughness').value = config.roughness;
                        document.getElementById('detail-level').value = config.detailLevel;
                        document.getElementById('density').value = config.density;
                        
                        // Update display values
                        document.getElementById('height-value').textContent = config.heightScale;
                        document.getElementById('roughness-value').textContent = config.roughness;
                        document.getElementById('detail-value').textContent = config.detailLevel;
                        document.getElementById('density-value').textContent = config.density;
                        
                        this.currentLandscape = config.landscape;
                        this.cameraMode = config.cameraMode;
                        this.camera.position.fromArray(config.cameraPosition);
                        
                        // Update UI and regenerate
                        this.updateRadioStations();
                        this.generateTerrain();
                        
                    } catch (error) {
                        console.error('Error loading configuration:', error);
                    }
                };
                reader.readAsText(file);
            }
        };
        
        input.click();
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        
        this.updateCamera();
        this.updatePerformanceMonitor();
        
        // Animate alien crystals
        if (this.currentLandscape === 'alien') {
            this.worldObjects.forEach((obj, index) => {
                if (obj.material && obj.material.emissive) {
                    obj.rotation.y += 0.01;
                    obj.material.emissiveIntensity = 0.3 + Math.sin(Date.now() * 0.005 + index) * 0.2;
                }
            });
        }
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DreamscapeApp();
});