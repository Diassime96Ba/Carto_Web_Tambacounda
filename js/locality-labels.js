/**
 * Outil d'affichage des noms de localités avec rendu premium
 */

class LocalityLabels {
    constructor(map, geoJsonLayer, geoJsonData) {
        this.map = map;
        this.layer = geoJsonLayer;
        this.data = geoJsonData;
        this.labelsOnMap = false;
        this.isVisible = false;
        this.currentZoom = map.getZoom();
        this.minZoomForLabels = 11;
        
        // Filtre pour Tambacounda (code 05)
        this.regionCode = '05';
        
        // Préparer les tooltips au chargement
        this._prepareTooltips();
    }
    
    /**
     * Vérifier si une localité appartient à Tambacounda
     */
    isTambacoundaLocality(feature) {
        if (!feature.properties || !feature.properties.NUM_VILLAG) {
            return false;
        }
        // Tambacounda utilise le code 05
        return feature.properties.NUM_VILLAG.startsWith(this.regionCode + '-');
    }

    /**
     * Préparer les tooltips dès l'initialisation
     */
    _prepareTooltips() {
        if (!this.data || !this.data.features) {
            console.warn('LocalityLabels: Pas de données GeoJSON à la préparation');
            return;
        }

        const self = this;
        let tooltipCount = 0;
        
        this.layer.eachLayer(function(layer) {
            // Vérifier que c'est une localité de Tambacounda
            if (!self.isTambacoundaLocality(layer.feature)) {
                return;
            }
            
            if (layer.feature && layer.feature.properties && layer.feature.properties.NOM) {
                const nomBrut = layer.feature.properties.NOM;
                const nom = self.formatLocalityName(nomBrut);
                
                if (!nom || nom.trim() === '') {
                    return;
                }
                
                const tooltipContent = `<span class="locality-text">${nom}</span>`;
                
                try {
                    layer.bindTooltip(tooltipContent, {
                        permanent: true,  // Permanent pour affichage constant
                        sticky: false,
                        direction: 'top',
                        offset: [0, -18],
                        className: 'locality-tooltip',
                        interactive: false,
                        opacity: 1
                    });
                    
                    // Fermer le tooltip par défaut (au démarrage)
                    // On l'ouvrira quand l'utilisateur clique sur le bouton "Noms"
                    layer.closeTooltip();
                    
                    tooltipCount++;
                } catch(e) {
                    console.error('LocalityLabels: Erreur à la création du tooltip pour', nom, e);
                }
            }
        });

        console.log('LocalityLabels: ' + tooltipCount + ' tooltips préparés pour Tambacounda');
        this.labelsOnMap = true;
    }

    /**
     * Formater le nom pour un affichage élégant
     */
    formatLocalityName(name) {
        if (!name) return '';
        return name.trim();
    }

    /**
     * Afficher les labels de localités
     */
    showLabels() {
        console.log('LocalityLabels: Affichage des labels');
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
     * Masquer les labels
     */
    hideLabels() {
        console.log('LocalityLabels: Masquage des labels');
        this.isVisible = false;
        const self = this;
        this.layer.eachLayer(function(layer) {
            // Ne masquer que les localités de Tambacounda
            if (!self.isTambacoundaLocality(layer.feature)) {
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
        console.log('LocalityLabels: updateLabelsVisibility - zoom =', zoom, ', isVisible =', this.isVisible, ', minZoom =', this.minZoomForLabels);

        if (zoom >= this.minZoomForLabels && this.isVisible) {
            // Afficher les tooltips permanents (seulement Tambacounda)
            let count = 0;
            const self = this;
            this.layer.eachLayer(function(layer) {
                // Vérifier que c'est une localité de Tambacounda
                if (!self.isTambacoundaLocality(layer.feature)) {
                    return;
                }
                
                const tooltip = layer.getTooltip();
                if (tooltip && !tooltip._isOpen) {
                    try {
                        layer.openTooltip();
                        count++;
                    } catch(e) {
                        console.error('LocalityLabels: Erreur ouverture tooltip', e);
                    }
                }
            });
            console.log('LocalityLabels: ' + count + ' tooltips Tambacounda affichés');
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
                        console.error('LocalityLabels: Erreur fermeture tooltip', e);
                    }
                }
            });
            console.log('LocalityLabels: ' + count + ' tooltips masqués');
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
        console.log('LocalityLabels: toggle() appelé, état actuel:', this.isVisible);
        if (this.isVisible) {
            this.hideLabels();
        } else {
            this.showLabels();
        }
        console.log('LocalityLabels: nouvel état:', this.isVisible);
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
    window.LocalityLabels = LocalityLabels;
}
