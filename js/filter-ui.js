/**
 * Interface utilisateur pour le filtrage par attributs
 */

class FilterUI {
    constructor(containerId, attributeFilter) {
        this.container = document.getElementById(containerId);
        this.filter = attributeFilter;
        this.layerUIState = new Map();
        this.init();
    }

    init() {
        if (!this.container) {
            console.error('Container not found:', containerId);
            return;
        }

        this.createFilterPanel();
        this.bindEvents();
    }

    createFilterPanel() {
        const html = `
            <div class="filter-panel-header">
                <h3>🔍 Filtres Avancés</h3>
                <button id="filter-toggle-btn" class="filter-toggle-btn" title="Afficher/Masquer">
                    <i class="fas fa-chevron-down"></i>
                </button>
            </div>
            <div class="filter-panel-content" id="filter-content">
                <div class="filter-search-group">
                    <label for="global-search">Recherche Globale:</label>
                    <input type="text" id="global-search" class="filter-input" 
                           placeholder="Rechercher dans tous les attributs...">
                </div>
                
                <div class="filter-layers-container" id="filter-layers"></div>
                
                <div class="filter-actions">
                    <button id="reset-all-btn" class="filter-btn filter-btn-secondary">
                        <i class="fas fa-redo"></i> Réinitialiser
                    </button>
                    <button id="export-btn" class="filter-btn filter-btn-secondary">
                        <i class="fas fa-download"></i> Exporter
                    </button>
                </div>
            </div>
            <div class="filter-status" id="filter-status"></div>
        `;

        this.container.innerHTML = html;
    }

    /**
     * Ajouter un contrôle de filtrage pour une couche
     */
    addLayerFilter(layerName, displayName) {
        const container = document.getElementById('filter-layers');
        if (!container) return;

        const layerId = `layer-filter-${layerName}`;
        
        const layerElement = document.createElement('div');
        layerElement.className = 'filter-layer-group';
        layerElement.innerHTML = `
            <div class="filter-layer-header">
                <h4>${displayName}</h4>
                <button class="filter-layer-toggle" data-layer="${layerName}">
                    <i class="fas fa-chevron-down"></i>
                </button>
            </div>
            <div class="filter-layer-content" id="${layerId}" style="display: none;">
                <div class="filter-layer-search">
                    <input type="text" class="layer-search-input" data-layer="${layerName}"
                           placeholder="Rechercher dans cette couche...">
                </div>
                <div class="filter-layer-attributes" data-layer="${layerName}"></div>
                <button class="filter-btn filter-btn-small" data-action="reset-layer" data-layer="${layerName}">
                    Réinitialiser
                </button>
            </div>
        `;

        container.appendChild(layerElement);

        // Persister l'état ouvert/fermé
        this.layerUIState.set(layerName, false);

        // Event listeners pour collapsible
        const toggleBtn = layerElement.querySelector('.filter-layer-toggle');
        toggleBtn.addEventListener('click', () => {
            const content = document.getElementById(layerId);
            const isOpen = content.style.display !== 'none';
            content.style.display = isOpen ? 'none' : 'block';
            this.layerUIState.set(layerName, !isOpen);
            
            // Rotation de l'icône
            toggleBtn.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
            toggleBtn.style.transition = 'transform 0.3s ease';
            
            if (!isOpen) {
                this.populateAttributeControls(layerName);
            }
        });
    }

    /**
     * Alimenter les contrôles d'attributs pour une couche
     */
    populateAttributeControls(layerName) {
        const attributes = this.filter.getLayerAttributes(layerName);
        const container = document.querySelector(
            `.filter-layer-attributes[data-layer="${layerName}"]`
        );

        if (!container || Object.keys(attributes).length === 0) return;

        // Limiter le nombre d'attributs affichés (les plus importants)
        const priorityAttributes = this.getPriorityAttributes(attributes);

        container.innerHTML = '';

        Object.entries(priorityAttributes).forEach(([attrName, values]) => {
            const attrElement = document.createElement('div');
            attrElement.className = 'filter-attribute';
            
            const label = document.createElement('label');
            label.className = 'filter-attribute-label';
            label.textContent = attrName;

            let control;
            
            if (values.length <= 10) {
                // Dropdown ou checkboxes pour peu d'options
                control = document.createElement('select');
                control.className = 'filter-attribute-select';
                control.dataset.layer = layerName;
                control.dataset.attribute = attrName;
                
                const emptyOption = document.createElement('option');
                emptyOption.value = '';
                emptyOption.textContent = '-- Tous --';
                control.appendChild(emptyOption);

                values.forEach(value => {
                    const option = document.createElement('option');
                    option.value = value;
                    option.textContent = String(value).substring(0, 50);
                    control.appendChild(option);
                });

                control.addEventListener('change', (e) => {
                    this.filter.filterLayer(layerName, attrName, e.target.value);
                    this.updateStatus();
                });
            } else {
                // Input de recherche pour beaucoup d'options
                control = document.createElement('input');
                control.type = 'text';
                control.className = 'filter-attribute-search';
                control.dataset.layer = layerName;
                control.dataset.attribute = attrName;
                control.placeholder = `Rechercher parmi ${values.length} valeurs...`;

                let timeout;
                control.addEventListener('input', (e) => {
                    clearTimeout(timeout);
                    timeout = setTimeout(() => {
                        const searchValue = e.target.value.toLowerCase();
                        const matchedValues = values.filter(v => 
                            String(v).toLowerCase().includes(searchValue)
                        );
                        if (matchedValues.length === 1) {
                            this.filter.filterLayer(layerName, attrName, matchedValues[0]);
                            this.updateStatus();
                        } else if (searchValue === '') {
                            this.filter.filterLayer(layerName, attrName, '');
                            this.updateStatus();
                        }
                    }, 300);
                });
            }

            attrElement.appendChild(label);
            attrElement.appendChild(control);
            container.appendChild(attrElement);
        });
    }

    /**
     * Obtenir les attributs prioritaires (les plus pertinents)
     */
    getPriorityAttributes(attributes) {
        const exclude = ['fid', 'ogr_fid', 'OBJECTID', 'OBJECTID_1', 'objectid', 'objectid_2'];
        const priorityKeywords = ['nom', 'name', 'code', 'département', 'région', 'type'];
        
        const filtered = {};
        Object.entries(attributes).forEach(([name, values]) => {
            if (!exclude.includes(name)) {
                filtered[name] = values;
            }
        });

        // Trier par priorité
        const sorted = {};
        priorityKeywords.forEach(keyword => {
            Object.keys(filtered).forEach(key => {
                if (key.toLowerCase().includes(keyword) && !sorted[key]) {
                    sorted[key] = filtered[key];
                    delete filtered[key];
                }
            });
        });

        // Ajouter le reste
        Object.assign(sorted, filtered);

        // Limiter à 8 attributs
        const result = {};
        let count = 0;
        for (const [key, value] of Object.entries(sorted)) {
            if (count >= 8) break;
            result[key] = value;
            count++;
        }

        return result;
    }

    /**
     * Mettre à jour l'affichage du status
     */
    updateStatus() {
        const statusDiv = document.getElementById('filter-status');
        if (!statusDiv) return;

        let html = '';
        let totalFiltered = 0;

        for (const [layerName] of this.filter.layers) {
            const count = this.filter.getFilteredCount(layerName);
            const filters = this.filter.activeFilters.get(layerName);
            
            if (filters && filters.size > 0) {
                totalFiltered++;
                html += `<small>📍 ${layerName}: ${count} résultats</small><br>`;
            }
        }

        if (totalFiltered > 0) {
            statusDiv.innerHTML = html;
            statusDiv.style.display = 'block';
        } else {
            statusDiv.style.display = 'none';
        }
    }

    /**
     * Lier les événements
     */
    bindEvents() {
        // Toggle du panneau
        const toggleBtn = document.getElementById('filter-toggle-btn');
        const content = document.getElementById('filter-content');
        if (toggleBtn && content) {
            toggleBtn.addEventListener('click', () => {
                const isOpen = content.style.display !== 'none';
                content.style.display = isOpen ? 'none' : 'block';
                toggleBtn.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(-180deg)';
            });
        }

        // Recherche globale
        const globalSearch = document.getElementById('global-search');
        if (globalSearch) {
            let timeout;
            globalSearch.addEventListener('input', (e) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    const term = e.target.value;
                    for (const [layerName] of this.filter.layers) {
                        this.filter.searchLayer(layerName, term);
                    }
                    this.updateStatus();
                }, 300);
            });
        }

        // Réinitialiser tous les filtres
        const resetBtn = document.getElementById('reset-all-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.filter.resetAllFilters();
                globalSearch.value = '';
                document.querySelectorAll('.filter-attribute-select').forEach(s => {
                    s.value = '';
                });
                this.updateStatus();
            });
        }

        // Réinitialiser par couche
        document.addEventListener('click', (e) => {
            if (e.target.dataset.action === 'reset-layer') {
                const layerName = e.target.dataset.layer;
                this.filter.resetFilters(layerName);
                this.populateAttributeControls(layerName);
                this.updateStatus();
            }
        });

        // Exporter
        const exportBtn = document.getElementById('export-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                this.exportData();
            });
        }
    }

    /**
     * Exporter les données filtrées
     */
    exportData() {
        const data = {
            timestamp: new Date().toISOString(),
            layers: {}
        };

        for (const [layerName] of this.filter.layers) {
            data.layers[layerName] = this.filter.exportFilteredData(layerName);
        }

        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `export_tambacounda_${new Date().getTime()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

if (typeof window !== 'undefined') {
    window.FilterUI = FilterUI;
}
