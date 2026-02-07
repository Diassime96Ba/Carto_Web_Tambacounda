/**
 * Système de filtrage avancé par attributs
 * Permet de rechercher et filtrer les features par attributs
 */

class AttributeFilter {
    constructor(map) {
        this.map = map;
        this.layers = new Map();
        this.filters = new Map();
        this.originalData = new Map();
        this.activeFilters = new Map();
    }

    /**
     * Enregistrer une couche pour le filtrage
     */
    registerLayer(layerName, geoJsonLayer, dataVariable) {
        this.layers.set(layerName, {
            layer: geoJsonLayer,
            dataVariable: dataVariable
        });
        
        // Sauvegarder les données originales
        if (dataVariable && Array.isArray(dataVariable.features)) {
            this.originalData.set(layerName, JSON.parse(JSON.stringify(dataVariable.features)));
        }
        
        // Initialiser les filtres actifs pour cette couche
        this.activeFilters.set(layerName, new Map());
    }

    /**
     * Obtenir tous les attributs disponibles pour une couche
     */
    getLayerAttributes(layerName) {
        const data = this.originalData.get(layerName);
        if (!data || data.length === 0) return {};
        
        const attributes = {};
        
        data.forEach(feature => {
            if (feature.properties) {
                Object.keys(feature.properties).forEach(key => {
                    if (!attributes[key]) {
                        attributes[key] = new Set();
                    }
                    const value = feature.properties[key];
                    if (value !== null && value !== undefined) {
                        attributes[key].add(value);
                    }
                });
            }
        });
        
        // Convertir les Sets en Arrays et trier
        const result = {};
        Object.keys(attributes).forEach(key => {
            result[key] = Array.from(attributes[key]).sort();
        });
        
        return result;
    }

    /**
     * Filtrer une couche par attribut
     */
    filterLayer(layerName, attributeName, attributeValue) {
        const layerInfo = this.layers.get(layerName);
        if (!layerInfo) return;

        const filters = this.activeFilters.get(layerName);
        
        if (!attributeValue || attributeValue === '') {
            // Supprimer le filtre
            filters.delete(attributeName);
        } else {
            // Ajouter/modifier le filtre
            filters.set(attributeName, attributeValue);
        }

        this.applyFilters(layerName);
    }

    /**
     * Rechercher dans une couche
     */
    searchLayer(layerName, searchTerm) {
        const layerInfo = this.layers.get(layerName);
        if (!layerInfo) return;

        const filters = this.activeFilters.get(layerName);
        
        if (!searchTerm || searchTerm.trim() === '') {
            filters.delete('_search');
        } else {
            filters.set('_search', searchTerm.toLowerCase());
        }

        this.applyFilters(layerName);
    }

    /**
     * Appliquer tous les filtres actifs à une couche
     */
    applyFilters(layerName) {
        const layerInfo = this.layers.get(layerName);
        const originalFeatures = this.originalData.get(layerName);
        const filters = this.activeFilters.get(layerName);

        if (!layerInfo || !originalFeatures) return;

        const geoJsonLayer = layerInfo.layer;
        
        // Filtrer les features
        const filtered = originalFeatures.filter(feature => {
            return this.featureMatchesFilters(feature, filters);
        });

        // Mettre à jour l'affichage
        geoJsonLayer.clearLayers();
        
        if (filtered.length > 0) {
            // Créer un nouveau GeoJSON avec les features filtrées
            const filteredGeoJson = {
                type: 'FeatureCollection',
                features: filtered
            };
            
            // Utiliser la même fonction de style et popup
            if (geoJsonLayer.options.onEachFeature) {
                filtered.forEach(feature => {
                    const layer = L.geoJSON(feature);
                    layer.eachLayer(l => {
                        if (geoJsonLayer.options.style) {
                            l.setStyle(geoJsonLayer.options.style(feature));
                        }
                        if (geoJsonLayer.options.onEachFeature) {
                            geoJsonLayer.options.onEachFeature(feature, l);
                        }
                        if (geoJsonLayer.options.pointToLayer) {
                            // Pour les points
                            geoJsonLayer.clearLayers();
                            L.geoJSON(filteredGeoJson, {
                                style: geoJsonLayer.options.style,
                                onEachFeature: geoJsonLayer.options.onEachFeature,
                                pointToLayer: geoJsonLayer.options.pointToLayer
                            }).eachLayer(l => geoJsonLayer.addLayer(l));
                            return;
                        }
                        geoJsonLayer.addLayer(l);
                    });
                });
            }
        }

        // Déclencher un événement personnalisé
        this.map.fire('filters:applied', {
            layer: layerName,
            count: filtered.length,
            filters: Object.fromEntries(filters)
        });
    }

    /**
     * Vérifier si une feature correspond aux filtres
     */
    featureMatchesFilters(feature, filters) {
        if (filters.size === 0) return true;

        for (const [key, value] of filters) {
            if (key === '_search') {
                // Recherche textuelle dans tous les attributs
                if (!this.searchInFeature(feature, value)) {
                    return false;
                }
            } else {
                // Filtre par attribut spécifique
                if (feature.properties && feature.properties[key] !== value) {
                    return false;
                }
            }
        }

        return true;
    }

    /**
     * Rechercher un terme dans tous les attributs d'une feature
     */
    searchInFeature(feature, searchTerm) {
        if (!feature.properties) return false;
        
        return Object.values(feature.properties).some(value => {
            if (value === null || value === undefined) return false;
            return String(value).toLowerCase().includes(searchTerm);
        });
    }

    /**
     * Réinitialiser tous les filtres d'une couche
     */
    resetFilters(layerName) {
        const filters = this.activeFilters.get(layerName);
        if (filters) {
            filters.clear();
            this.applyFilters(layerName);
        }
    }

    /**
     * Réinitialiser tous les filtres
     */
    resetAllFilters() {
        for (const [layerName, filters] of this.activeFilters) {
            filters.clear();
            this.applyFilters(layerName);
        }
    }

    /**
     * Obtenir le nombre de features filtrées
     */
    getFilteredCount(layerName) {
        const originalFeatures = this.originalData.get(layerName);
        const filters = this.activeFilters.get(layerName);
        
        if (!originalFeatures) return 0;
        
        return originalFeatures.filter(feature => 
            this.featureMatchesFilters(feature, filters)
        ).length;
    }

    /**
     * Exporter les données filtrées en GeoJSON
     */
    exportFilteredData(layerName) {
        const originalFeatures = this.originalData.get(layerName);
        const filters = this.activeFilters.get(layerName);
        
        const filtered = originalFeatures.filter(feature =>
            this.featureMatchesFilters(feature, filters)
        );

        return {
            type: 'FeatureCollection',
            features: filtered
        };
    }
}

// Exporter pour utilisation globale
if (typeof window !== 'undefined') {
    window.AttributeFilter = AttributeFilter;
}
