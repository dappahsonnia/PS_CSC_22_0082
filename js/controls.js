/**
 * VR Controls Setup
 * Handles desktop and VR navigation for the luxury house tour
 */

/* ─── Teleport indicator component ─── */
AFRAME.registerComponent('teleport-indicator', {
    init: function () {
        // Create a visual ring indicator on the ground
        this.ring = document.createElement('a-ring');
        this.ring.setAttribute('radius-inner', 0.3);
        this.ring.setAttribute('radius-outer', 0.4);
        this.ring.setAttribute('rotation', '-90 0 0');
        this.ring.setAttribute('material', {
            color: '#d4af37',
            opacity: 0.6,
            transparent: true
        });
        this.ring.setAttribute('visible', false);
        this.el.sceneEl.appendChild(this.ring);
    }
});

/* ─── Floor Snap component for walking/gravity ─── */
AFRAME.registerComponent('floor-snap', {
    schema: {
        eyeHeight: { type: 'number', default: 1.6 },
        groundSelector: { type: 'string', default: '.nav-floor' },
        offset: { type: 'number', default: 0.05 }
    },
    init: function () {
        this.raycaster = new THREE.Raycaster();
        this.down = new THREE.Vector3(0, -1, 0);
        this.floorY = this.el.getAttribute('position').y;
    },
    tick: function () {
        const rigPos = this.el.getAttribute('position');
        const camera = this.el.querySelector('[camera]');
        if (!camera) return;

        const cameraWorldPos = new THREE.Vector3();
        camera.object3D.getWorldPosition(cameraWorldPos);

        const rayOrigin = new THREE.Vector3(cameraWorldPos.x, cameraWorldPos.y + 2, cameraWorldPos.z);
        this.raycaster.set(rayOrigin, this.down);

        // Find all potential ground intersections
        const groundEls = Array.from(document.querySelectorAll(this.data.groundSelector));
        const intersects = this.raycaster.intersectObjects(groundEls.map(el => el.object3D), true);

        if (intersects.length > 0) {
            // Find the first hit that isn't part of the camera rig
            let hit = null;
            for (let i = 0; i < intersects.length; i++) {
                let obj = intersects[i].object;
                let isRigChild = false;
                obj.traverseAncestors((anc) => {
                    if (anc === this.el.object3D) isRigChild = true;
                });
                if (!isRigChild) {
                    hit = intersects[i];
                    break;
                }
            }

            if (hit) {
                const cameraLocalPos = camera.getAttribute('position') || { x: 0, y: 0, z: 0 };
                const targetRigY = hit.point.y + this.data.eyeHeight - (cameraLocalPos.y || 0);

                // Smoothly lerp the rig's Y to the target
                const currentY = rigPos.y;
                const newY = currentY + (targetRigY - currentY) * 0.15;

                this.el.setAttribute('position', { x: rigPos.x, y: newY, z: rigPos.z });
            }
        }
    }
});

/* ─── Smooth locomotion for VR controllers ─── */
AFRAME.registerComponent('smooth-locomotion', {
    schema: {
        speed: { type: 'number', default: 3 },
        fly: { type: 'boolean', default: false }
    },

    init: function () {
        this.velocity = new THREE.Vector3();
        this.direction = new THREE.Vector3();
    },

    tick: function (time, delta) {
        if (!delta) return;
        const dt = delta / 1000;
        const el = this.el;
        const pos = el.getAttribute('position');

        // Bounds clamping
        pos.x = Math.max(-25, Math.min(25, pos.x));
        pos.z = Math.max(-25, Math.min(25, pos.z));

        // fly: false logic is handled by floor-snap component
        el.setAttribute('position', pos);
    }
});

/* ─── Minimap / location awareness ─── */
AFRAME.registerComponent('location-label', {
    schema: {
        zones: { type: 'string', default: '[]' }
    },
    init: function () {
        this.label = document.getElementById('location-text');
        this.zones = [
            { name: 'Living Room', xMin: -8, xMax: 1, zMin: -4, zMax: 5, yMin: 0, yMax: 4 },
            { name: 'Kitchen', xMin: 1, xMax: 8, zMin: -1, zMax: 5, yMin: 0, yMax: 4 },
            { name: 'Dining Room', xMin: 1, xMax: 8, zMin: -5, zMax: -1, yMin: 0, yMax: 4 },
            { name: 'Bedroom', xMin: -8, xMax: 3, zMin: -4, zMax: 5, yMin: 4, yMax: 9 },
            { name: 'Bathroom', xMin: 3, xMax: 8, zMin: -5, zMax: 1, yMin: 4, yMax: 9 },
            { name: 'Study', xMin: 3, xMax: 8, zMin: 0, zMax: 5, yMin: 4, yMax: 9 },
            { name: 'Garage', xMin: -17, xMax: -11, zMin: -5, zMax: 2, yMin: -1, yMax: 5 },
            { name: 'Pool Area', xMin: -5, xMax: 5, zMin: 7, zMax: 14, yMin: -1, yMax: 2 },
            { name: 'Patio', xMin: -8, xMax: 8, zMin: 4, zMax: 8, yMin: 0, yMax: 2 },
            { name: 'Garden', xMin: -20, xMax: 20, zMin: 10, zMax: 25, yMin: -1, yMax: 4 }
        ];
        this.currentZone = '';
        this.checkInterval = 500;
        this.lastCheck = 0;
    },
    tick: function (time) {
        if (time - this.lastCheck < this.checkInterval) return;
        this.lastCheck = time;

        const pos = this.el.getAttribute('position');
        let zone = 'Exterior';
        for (let i = 0; i < this.zones.length; i++) {
            const z = this.zones[i];
            if (pos.x >= z.xMin && pos.x <= z.xMax &&
                pos.y >= z.yMin && pos.y <= z.yMax &&
                pos.z >= z.zMin && pos.z <= z.zMax) {
                zone = z.name;
                break;
            }
        }
        if (zone !== this.currentZone) {
            this.currentZone = zone;
            if (this.label) {
                this.label.textContent = zone;
            }
        }
    }
});

/* ─── Navigation Point (Teleport Hotspot) ─── */
AFRAME.registerComponent('nav-point', {
    schema: {
        destination: { type: 'vec3' },
        label: { type: 'string', default: '' }
    },

    init: function () {
        const el = this.el;
        const data = this.data;

        // Visual feedback on hover
        el.addEventListener('mouseenter', () => {
            el.setAttribute('scale', '1.2 1.2 1.2');
            if (el.components['glow-pulse']) {
                el.setAttribute('glow-pulse', 'intensity', 1.5);
            }
        });

        el.addEventListener('mouseleave', () => {
            el.setAttribute('scale', '1 1 1');
            if (el.components['glow-pulse']) {
                el.setAttribute('glow-pulse', 'intensity', 1.0);
            }
        });

        // Teleport on click
        el.addEventListener('click', () => {
            const rig = document.getElementById('cameraRig');
            if (rig) {
                // Smoothly or instantly move the rig
                rig.setAttribute('position', data.destination);
                console.log('Teleported to:', data.label || data.destination);
            }
        });

        // Add class for raycasting if not present
        if (!el.classList.contains('clickable')) {
            el.classList.add('clickable');
        }
    }
});
