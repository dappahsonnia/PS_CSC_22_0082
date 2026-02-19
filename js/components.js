/**
 * Custom A-Frame Components for VR Modern Luxury House
 * Water animation, interactions, and visual effects
 */

/* ─── Water Animation Component ─── */
AFRAME.registerComponent('water-animation', {
    schema: {
        speed: { type: 'number', default: 0.5 },
        amplitude: { type: 'number', default: 0.08 },
        color: { type: 'color', default: '#3a8fbf' },
        opacity: { type: 'number', default: 0.7 },
        scrollSpeed: { type: 'number', default: 0.05 } // Texture scroll speed
    },

    init: function () {
        this.time = 0;
        var elSrc = this.el.getAttribute('src');
        var materialConfig = {
            color: this.data.color,
            opacity: this.data.opacity,
            transparent: true,
            metalness: 0.6,
            roughness: 0.2,
            side: 'double'
        };
        if (elSrc) {
            materialConfig.src = elSrc;
            materialConfig.repeat = { x: 4, y: 4 }; // Tile the texture
        }
        this.el.setAttribute('material', materialConfig);

        // Create multiple water surface planes for ripple effect
        this.waves = [];
        for (let i = 0; i < 3; i++) {
            const wave = document.createElement('a-plane');
            wave.setAttribute('width', this.el.getAttribute('width') || 8);
            wave.setAttribute('height', this.el.getAttribute('height') || 5);
            var waveConfig = {
                color: i === 0 ? '#4aa3d4' : i === 1 ? '#3a8fbf' : '#2d7aaa',
                opacity: 0.15 - i * 0.03,
                transparent: true,
                side: 'double'
            };
            if (elSrc) {
                // Apply same texture to waves for consistent look
                waveConfig.src = elSrc;
                waveConfig.repeat = { x: 4, y: 4 };
            }
            wave.setAttribute('material', waveConfig);
            wave.setAttribute('position', { x: 0, y: 0.01 + i * 0.01, z: 0 });
            wave.setAttribute('rotation', { x: 0, y: i * 15, z: 0 });
            this.el.appendChild(wave);
            this.waves.push(wave);
        }
    },

    tick: function (time, delta) {
        this.time += delta * 0.001 * this.data.speed;
        const el = this.el;
        const pos = el.getAttribute('position');

        // Access mesh for texture scrolling
        var mesh = el.getObject3D('mesh');
        if (mesh && mesh.material && mesh.material.map) {
            mesh.material.map.offset.y += delta * 0.0001 * (this.data.scrollSpeed * 100);
            mesh.material.map.offset.x += delta * 0.00005 * (this.data.scrollSpeed * 100); // Slight diagonal
        }

        // Gentle vertical bob
        el.setAttribute('position', {
            x: pos.x,
            y: pos.y + Math.sin(this.time * 2) * 0.0005 - Math.sin((this.time - delta * 0.001 * this.data.speed) * 2) * 0.0005,
            z: pos.z
        });

        // Animate wave layers
        this.waves.forEach(function (wave, i) {
            const offset = i * 1.5;
            // Scroll wave textures in different directions
            var waveMesh = wave.getObject3D('mesh');
            if (waveMesh && waveMesh.material && waveMesh.material.map) {
                // Different speeds/directions for layers
                var dir = i % 2 === 0 ? 1 : -1;
                waveMesh.material.map.offset.y += delta * 0.00015 * dir;
                waveMesh.material.map.offset.x += delta * 0.0001 * dir;
            }

            wave.setAttribute('position', {
                x: Math.sin(this.time + offset) * 0.02,
                y: 0.01 + i * 0.01 + Math.sin(this.time * 1.5 + offset) * 0.005,
                z: Math.cos(this.time * 0.8 + offset) * 0.02
            });
        }.bind(this));
    }
});


/* ─── Caustics Light Effect (Pool underwater shimmer) ─── */
AFRAME.registerComponent('caustics', {
    schema: {
        speed: { type: 'number', default: 1 }
    },
    init: function () {
        this.time = 0;
        this.baseIntensity = this.el.getAttribute('light').intensity || 0.5;
    },
    tick: function (time, delta) {
        this.time += delta * 0.001 * this.data.speed;
        const intensity = this.baseIntensity + Math.sin(this.time * 3) * 0.15 + Math.sin(this.time * 7) * 0.05;
        this.el.setAttribute('light', 'intensity', Math.max(0.1, intensity));
    }
});


/* ─── Tree Sway Component ─── */
AFRAME.registerComponent('tree-sway', {
    schema: {
        speed: { type: 'number', default: 0.3 },
        amount: { type: 'number', default: 2 }
    },
    init: function () {
        this.time = Math.random() * 100; // Random phase offset
        this.baseRotation = this.el.getAttribute('rotation') || { x: 0, y: 0, z: 0 };
    },
    tick: function (time, delta) {
        this.time += delta * 0.001 * this.data.speed;
        const rx = this.baseRotation.x + Math.sin(this.time) * this.data.amount;
        const rz = this.baseRotation.z + Math.cos(this.time * 0.7) * this.data.amount * 0.5;
        this.el.setAttribute('rotation', { x: rx, y: this.baseRotation.y, z: rz });
    }
});


/* ─── Interactive Door Component ─── */
AFRAME.registerComponent('interactive-door', {
    schema: {
        openAngle: { type: 'number', default: -90 },
        speed: { type: 'number', default: 2 }
    },
    init: function () {
        this.isOpen = false;
        this.currentAngle = 0;
        this.targetAngle = 0;

        this.el.classList.add('clickable');
        this.el.setAttribute('class', 'clickable');
        this.el.addEventListener('click', this.toggle.bind(this));
    },
    toggle: function () {
        this.isOpen = !this.isOpen;
        this.targetAngle = this.isOpen ? this.data.openAngle : 0;
    },
    tick: function (time, delta) {
        if (Math.abs(this.currentAngle - this.targetAngle) > 0.5) {
            const dir = this.targetAngle > this.currentAngle ? 1 : -1;
            this.currentAngle += dir * this.data.speed * (delta * 0.06);
            if ((dir > 0 && this.currentAngle > this.targetAngle) ||
                (dir < 0 && this.currentAngle < this.targetAngle)) {
                this.currentAngle = this.targetAngle;
            }
            this.el.setAttribute('rotation', { x: 0, y: this.currentAngle, z: 0 });
        }
    }
});


/* ─── Toggle Light Component ─── */
AFRAME.registerComponent('toggle-light', {
    schema: {
        target: { type: 'selector' }
    },
    init: function () {
        this.isOn = true;
        this.el.classList.add('clickable');
        this.el.addEventListener('click', this.toggle.bind(this));
    },
    toggle: function () {
        this.isOn = !this.isOn;
        if (this.data.target) {
            this.data.target.setAttribute('light', 'intensity', this.isOn ? 1 : 0);
        }
        this.el.setAttribute('material', 'emissiveIntensity', this.isOn ? 1 : 0);
    }
});


/* ─── Glow Pulse Component ─── */
AFRAME.registerComponent('glow-pulse', {
    schema: {
        minIntensity: { type: 'number', default: 0.6 },
        maxIntensity: { type: 'number', default: 1.0 },
        speed: { type: 'number', default: 1 }
    },
    init: function () {
        this.time = Math.random() * 10;
    },
    tick: function (time, delta) {
        this.time += delta * 0.001 * this.data.speed;
        const t = (Math.sin(this.time) + 1) / 2;
        const intensity = this.data.minIntensity + t * (this.data.maxIntensity - this.data.minIntensity);
        if (this.el.getAttribute('light')) {
            this.el.setAttribute('light', 'intensity', intensity);
        }
    }
});


/* ─── Floating Animation ─── */
AFRAME.registerComponent('float-animation', {
    schema: {
        height: { type: 'number', default: 0.05 },
        speed: { type: 'number', default: 1 }
    },
    init: function () {
        this.time = Math.random() * 100;
        this.startY = this.el.getAttribute('position').y;
    },
    tick: function (time, delta) {
        this.time += delta * 0.001 * this.data.speed;
        const pos = this.el.getAttribute('position');
        pos.y = this.startY + Math.sin(this.time) * this.data.height;
        this.el.setAttribute('position', pos);
    }
});


/* ─── Auto-rotate (slow decorative spin) ─── */
AFRAME.registerComponent('auto-rotate', {
    schema: {
        speed: { type: 'number', default: 10 }
    },
    tick: function (time, delta) {
        const rot = this.el.getAttribute('rotation');
        rot.y += this.data.speed * delta * 0.001;
        this.el.setAttribute('rotation', rot);
    }
});


/* ─── Ceiling Fan Component ─── */
AFRAME.registerComponent('ceiling-fan', {
    schema: {
        speed: { type: 'number', default: 120 },
        bladeCount: { type: 'number', default: 4 },
        bladeLength: { type: 'number', default: 0.6 },
        color: { type: 'color', default: '#8B7355' },
        src: { type: 'string', default: '' }
    },
    init: function () {
        // Fan motor housing
        var motor = document.createElement('a-cylinder');
        motor.setAttribute('radius', 0.1);
        motor.setAttribute('height', 0.12);
        motor.setAttribute('color', '#555');
        motor.setAttribute('metalness', 0.7);
        motor.setAttribute('position', '0 0 0');
        this.el.appendChild(motor);

        // Mounting rod
        var rod = document.createElement('a-cylinder');
        rod.setAttribute('radius', 0.02);
        rod.setAttribute('height', 0.3);
        rod.setAttribute('color', '#555');
        rod.setAttribute('metalness', 0.8);
        rod.setAttribute('position', '0 0.2 0');
        this.el.appendChild(rod);

        // Blades container (this rotates)
        this.bladesContainer = document.createElement('a-entity');
        this.bladesContainer.setAttribute('position', '0 0 0');
        this.el.appendChild(this.bladesContainer);

        // Create blades
        var angleStep = 360 / this.data.bladeCount;
        for (var i = 0; i < this.data.bladeCount; i++) {
            var blade = document.createElement('a-box');
            var angle = angleStep * i;
            var rad = angle * Math.PI / 180;
            var bx = Math.cos(rad) * this.data.bladeLength * 0.5;
            var bz = Math.sin(rad) * this.data.bladeLength * 0.5;
            blade.setAttribute('width', this.data.bladeLength);
            blade.setAttribute('height', 0.015);
            blade.setAttribute('depth', 0.12);
            blade.setAttribute('color', this.data.color);
            blade.setAttribute('roughness', 0.7);

            if (this.data.src) {
                blade.setAttribute('src', this.data.src);
                blade.setAttribute('repeat', '1 0.2');
            }

            blade.setAttribute('position', bx + ' -0.02 ' + bz);
            blade.setAttribute('rotation', '0 ' + (-angle) + ' 0');
            this.bladesContainer.appendChild(blade);
        }

        this.angle = 0;
    },
    tick: function (time, delta) {
        this.angle += this.data.speed * delta * 0.001;
        this.bladesContainer.setAttribute('rotation', '0 ' + this.angle + ' 0');
    }
});


/* ─── Roaming Dog Component ─── */
AFRAME.registerComponent('roaming-dog', {
    schema: {
        speed: { type: 'number', default: 1.5 },
        boundX: { type: 'vec2', default: { x: -20, y: 20 } },
        boundZ: { type: 'vec2', default: { x: -10, y: 20 } }
    },
    init: function () {
        this.time = 0;
        this.legTime = 0;
        this.target = new THREE.Vector3();

        // If the entity has children, use them as body parts
        if (this.el.children.length > 0) {
            this.isCustomModel = true;
            // Map common parts - assuming standard order or finding by tag/mesh
            // index.html order: body(0), head(1), snout(2), nose(3), eyes(4,5), ears(6,7), legs(8,9,10,11), tail(12)
            const children = this.el.children;
            this.body = children[0];
            this.head = children[1];
            this.legs = [children[8], children[9], children[10], children[11]];
            this.tail = children[12];
        } else {
            this.isCustomModel = false;
            this.createDefaultModel();
        }

        this.pickNewTarget();
    },

    createDefaultModel: function () {
        // Dog body
        this.body = document.createElement('a-box');
        this.body.setAttribute('width', 0.6);
        this.body.setAttribute('height', 0.3);
        this.body.setAttribute('depth', 0.25);
        this.body.setAttribute('color', '#8B6F47');
        this.body.setAttribute('roughness', 0.9);
        this.body.setAttribute('position', '0 0.4 0');
        this.el.appendChild(this.body);

        // Head
        this.head = document.createElement('a-box');
        this.head.setAttribute('width', 0.2);
        this.head.setAttribute('height', 0.2);
        this.head.setAttribute('depth', 0.2);
        this.head.setAttribute('color', '#7A5F3A');
        this.head.setAttribute('roughness', 0.9);
        this.head.setAttribute('position', '0.35 0.5 0');
        this.el.appendChild(this.head);

        // ... Snout, Nose, Ears, Eyes (omitted for brevity in refactor logic)
        // (Maintaining the previous creation logic internally if needed)

        // Legs (animated)
        this.legs = [];
        var legPositions = [
            { x: 0.2, z: 0.1 }, { x: 0.2, z: -0.1 },
            { x: -0.2, z: 0.1 }, { x: -0.2, z: -0.1 }
        ];
        for (var i = 0; i < 4; i++) {
            var leg = document.createElement('a-box');
            leg.setAttribute('width', 0.06);
            leg.setAttribute('height', 0.25);
            leg.setAttribute('depth', 0.06);
            leg.setAttribute('color', '#8B6F47');
            leg.setAttribute('roughness', 0.9);
            leg.setAttribute('position', legPositions[i].x + ' 0.13 ' + legPositions[i].z);
            this.el.appendChild(leg);
            this.legs.push(leg);
        }

        // Tail
        this.tail = document.createElement('a-box');
        this.tail.setAttribute('width', 0.25);
        this.tail.setAttribute('height', 0.04);
        this.tail.setAttribute('depth', 0.04);
        this.tail.setAttribute('color', '#8B6F47');
        this.tail.setAttribute('position', '-0.4 0.55 0');
        this.tail.setAttribute('rotation', '0 0 30');
        this.el.appendChild(this.tail);
    },

    pickNewTarget: function () {
        let attempts = 0;
        let x, z;
        while (attempts < 50) {
            x = (Math.random() - 0.5) * 40; // Broad roaming range
            z = (Math.random() - 0.5) * 40;
            if (this.isSafeLocation(x, z)) {
                this.target.set(x, 0.1, z);
                return;
            }
            attempts++;
        }
        // Fallback
        this.target.set(0, 0.1, 15);
    },

    isSafeLocation: function (x, z) {
        // Perimeter Fence Check (approx -22 to 22)
        if (Math.abs(x) > 21 || z < -11 || z > 21) return false;

        // Building Exclusion Zone (Main House + Garage)
        // Main house -8 to 8 X, -5 to 5 Z
        if (x > -8.5 && x < 8.5 && z > -5.5 && z < 5.5) return false;

        // Garage -14 to -8 X, -5 to 1.5 Z
        if (x > -14.5 && x < -7.5 && z > -5.5 && z < 1.5) return false;

        // Pool Exclusion Zone
        // -4.5 to 4.5 X, 7.5 to 12.5 Z
        if (x > -4.8 && x < 4.8 && z > 7.2 && z < 13.2) return false;

        // Tree Obstacles (Small radius check)
        const trees = [
            { x: -12, z: 8 }, { x: 12, z: 5 }, { x: -10, z: -8 },
            { x: 15, z: 18 }, { x: 10, z: -6 }, { x: -8, z: 16 }
        ];
        for (let tree of trees) {
            const dx = x - tree.x;
            const dz = z - tree.z;
            if (Math.sqrt(dx * dx + dz * dz) < 1.2) return false;
        }

        // Other furniture (Pool table, Dining set)
        if (x > 11 && x < 15.5 && z > 8.5 && z < 11.5) return false; // Pool table
        if (x > 10.5 && x < 13.5 && z > 2.5 && z < 5.5) return false; // Outdoor dining

        return true;
    },

    tick: function (time, delta) {
        const deltaS = delta * 0.001;
        const pos = this.el.getAttribute('position');
        const currentPos = new THREE.Vector3(pos.x, 0.1, pos.z);
        const dist = this.target.distanceTo(currentPos);

        if (dist < 0.5) {
            this.pickNewTarget();
            return;
        }

        this.legTime += deltaS * this.data.speed * 6;

        // Move towards target
        const moveDir = new THREE.Vector3().subVectors(this.target, currentPos).normalize();
        const nextX = pos.x + moveDir.x * this.data.speed * deltaS;
        const nextZ = pos.z + moveDir.z * this.data.speed * deltaS;

        if (this.isSafeLocation(nextX, nextZ)) {
            pos.x = nextX;
            pos.z = nextZ;
            this.el.setAttribute('position', pos);
        } else {
            this.pickNewTarget();
        }

        // Face target - if custom model faces +Z, use atan2(x, z)
        const angle = Math.atan2(moveDir.x, moveDir.z) * (180 / Math.PI);
        this.el.setAttribute('rotation', { x: 0, y: angle, z: 0 });

        // Animate legs (swinging)
        if (this.legs && this.legs.length >= 4) {
            const legSwing = Math.sin(this.legTime) * 25;
            // index.html order: FrontL(8), FrontR(9), BackL(10), BackR(11)
            // Swing legs in opposition
            this.legs[0].setAttribute('rotation', { x: legSwing, y: 0, z: 0 });
            this.legs[1].setAttribute('rotation', { x: -legSwing, y: 0, z: 0 });
            this.legs[2].setAttribute('rotation', { x: -legSwing, y: 0, z: 0 });
            this.legs[3].setAttribute('rotation', { x: legSwing, y: 0, z: 0 });
        }

        // Tail wag
        if (this.tail) {
            const tailWag = Math.sin(this.legTime * 2) * 20;
            this.tail.setAttribute('rotation', { x: -30, y: tailWag, z: 0 });
        }

        // Gentle body bob
        if (this.body) {
            const bodyBob = Math.abs(Math.cos(this.legTime)) * 0.04;
            const bodyPos = this.body.getAttribute('position');
            bodyPos.y = 0.45 + bodyBob;
            this.body.setAttribute('position', bodyPos);
        }
    }
});
