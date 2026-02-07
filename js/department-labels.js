/**
 * Outil d'affichage des noms de départements avec rendu premium
 */

class DepartmentLabels {
    constructor(map, geoJsonLayer, geoJsonData) {
        this.map = map;
        this.layer = geoJsonLayer;
        this.data = geoJsonData;
        this.labelsOnMap = false;
        this.isVisible = false;
        this.currentZoom = map.getZoom();
        this.minZoomForLabels = 6; // Afficher les labels des départements à partir du zoom 6
        
        // Filtre pour Tambacounda (region code 05)
        this.regionCode = '05';
        
        // Préparer les tooltips au chargement
        this._prepareTooltips();
    }
    
    /**
     * Vérifier si un département appartient à Tambacounda
     */
    isTambacoundaDepartment(feature) {
        if (!feature.properties || !feature.properties.cod_reg) {
            return false;
        }
        // Tambacounda utilise le code 05
        return feature.properties.cod_reg === this.regionCode;
    }

    /**
     * Préparer les tooltips dès l'initialisation
     */
    _prepareTooltips() {
        if (!this.data || !this.data.features) {
            console.warn('DepartmentLabels: Pas de données GeoJSON à la préparation');
            return;
        }

        const self = this;
        let tooltipCount = 0;
        
        this.layer.eachLayer(function(layer) {
            // Vérifier que c'est un département de Tambacounda
            if (!self.isTambacoundaDepartment(layer.feature)) {
                return;
            }
            
            if (layer.feature && layer.feature.properties && layer.feature.properties.dept) {
                const nomBrut = layer.feature.properties.dept;
                const nom = self.formatDepartmentName(nomBrut);
                
                if (!nom || nom.trim() === '') {
                    return;
                }
                
                const tooltipContent = `<span class="department-text">${nom}</span>`;
                
                try {
                    layer.bindTooltip(tooltipContent, {
                        permanent: true,  // Permanent pour affichage constant
                        sticky: false,
                        direction: 'center',
                        className: 'department-tooltip',
                        interactive: false,
                        opacity: 1
                    });
                    
                    // Fermer le tooltip par défaut (au démarrage)
                    // On l'ouvrira quand l'utilisateur clique sur le bouton "Noms"
                    layer.closeTooltip();
                    
                    tooltipCount++;
                } catch(e) {
                    console.error('DepartmentLabels: Erreur à la création du tooltip pour', nom, e);
                }
            }
        });

        console.log('DepartmentLabels: ' + tooltipCount + ' tooltips préparés pour Tambacounda');
        this.labelsOnMap = true;
    }

    /**
     * Formater le nom du département
     */
    formatDepartmentName(name) {
        if (!name) return '';
        return name.trim();
    }

    /**
     * Afficher les labels des départements
     */
    showLabels() {
        console.log('DepartmentLabels: Affichage des labels');
        this.isVisible = true;

        // Écouter les changements de zoom
        if (!this._zoomListener) {
            this._zoomListener = () => this.updateLabelsVisibility();
            this.map.on('zoom', this._zoomListener);
        }

        // Afficher les labels immédiatement selon le zoom
        this.updateLabelsVisibility();
    }

    /**
     * Masquer les labels des départements
     */
    hideLabels() {
        console.log('DepartmentLabels: Masquage des labels');
        this.isVisible = false;
        const self = this;
        this.layer.eachLayer(function(layer) {
            // Ne masquer que les départements de Tambacounda
            if (!self.isTambacoundaDepartment(layer.feature)) {
                return;
            }
            if (layer.closeTooltip) {
                layer.closeTooltip();
            }
        });
    }

    /**
     * Mettre à jour la visibilité des labels selon le zoom
     */
    updateLabelsVisibility() {
        const zoom = this.map.getZoom();
        console.log('DepartmentLabels: updateLabelsVisibility - zoom =', zoom, ', isVisible =', this.isVisible, ', minZoom =', this.minZoomForLabels);

        if (zoom >= this.minZoomForLabels && this.isVisible) {
            // Afficher les tooltips permanents (seulement Tambacounda)
            let count = 0;
            const self = this;
            this.layer.eachLayer(function(layer) {
                // Vérifier que c'est un département de Tambacounda
                if (!self.isTambacoundaDepartment(layer.feature)) {
                    return;
                }
                
                const tooltip = layer.getTooltip();
                if (tooltip && !tooltip._isOpen) {
                    try {
                        layer.openTooltip();
                        count++;
                    } catch(e) {
                        console.error('DepartmentLabels: Erreur ouverture tooltip', e);
                    }
                }
            });
            console.log('DepartmentLabels: ' + count + ' tooltips Tambacounda affichés');
        } else {
            // Masquer les tooltips
            let count = 0;
            this.layer.eachLayer(function(layer) {
                const tooltip = layer.getTooltip();
                if (tooltip && tooltip._isOpen) {
                    try {
                        layer.closeTooltip();
                        count++;
                    } catch(e) {
                        console.error('DepartmentLabels: Erreur fermeture tooltip', e);
                    }
                }
            });
            console.log('DepartmentLabels: ' + count + ' tooltips masqués');
        }
    }

    /**
     * Mettre à jour le zoom
     */
    updateZoom() {
        this.currentZoom = this.map.getZoom();
        if (this.isVisible) {
            this.updateLabelsVisibility();
        }
    }

    /**
     * Basculer l'affichage des labels
     */
    toggle() {
        console.log('DepartmentLabels: toggle() appelé, état actuel:', this.isVisible);
        if (this.isVisible) {
            this.hideLabels();
        } else {
            this.showLabels();
        }
        console.log('DepartmentLabels: nouvel état:', this.isVisible);
    }

    /**
     * Obtenir l'état d'affichage
     */
    getState() {
        return this.isVisible;
    }

    /**
     * Nettoyer les écouteurs d'événements
     */
    destroy() {
        if (this._zoomListener) {
            this.map.off('zoom', this._zoomListener);
        }
    }
}

if (typeof window !== 'undefined') {
    window.DepartmentLabels = DepartmentLabels;
}
