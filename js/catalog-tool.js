/**
 * Outil Catalogue - Affiche les informations des couches
 */

class CatalogTool {
    constructor(map) {
        this.map = map;
        this.catalogData = this.initializeCatalog();
    }

    initializeCatalog() {
        return [
            {
                id: 'tambacounda',
                name: 'Tambacounda',
                icon: '🌍',
                description: 'Région principale de Tambacounda',
                type: 'Polygone',
                attributes: ['Région', 'Statut', 'Code', 'Shape_Area'],
                extent: 'Complète la région',
                scale: '1:1000000',
                source: 'Admin Data',
                lastUpdate: '2025-12-15',
                contact: 'SIG Tambacounda'
            },
            {
                id: 'departments',
                name: 'Departments',
                icon: '📍',
                description: 'Limites des départements administratifs',
                type: 'Polygone',
                attributes: ['dept', 'cod_dept', 'reg', 'ccod_dept'],
                extent: 'Région de Tambacounda',
                scale: '1:500000',
                source: 'Admin Boundaries',
                lastUpdate: '2025-12-10',
                contact: 'Direction Administrative'
            },
            {
                id: 'hydrology',
                name: 'Hydrologie',
                icon: '💧',
                description: 'Réseau hydrographique (cours d\'eau, rivières)',
                type: 'Ligne',
                attributes: ['NOM', 'CODE', 'LIBELLE', 'LENGTH'],
                extent: 'Bassin versant Sénégal',
                scale: '1:250000',
                source: 'IGN / Données Hydrographiques',
                lastUpdate: '2025-11-20',
                contact: 'Ministère Ressources Hydriques'
            },
            {
                id: 'arrondissements',
                name: 'Arrondissements',
                icon: '🗺️',
                description: 'Limites des arrondissements',
                type: 'Polygone',
                attributes: ['NOMARRO', 'ADMI1', 'ADMI2', 'ADMI3', 'Shape_Area'],
                extent: 'Région entière',
                scale: '1:300000',
                source: 'Admin Boundaries',
                lastUpdate: '2025-12-01',
                contact: 'Collectivités Locales'
            },
            {
                id: 'routes',
                name: 'Routes',
                icon: '🛣️',
                description: 'Réseau routier (routes, chemins)',
                type: 'Ligne',
                attributes: ['CODE', 'FONCTION', 'LONGUEUR'],
                extent: 'Région de Tambacounda',
                scale: '1:250000',
                source: 'IGN',
                lastUpdate: '2025-10-25',
                contact: 'Ministère Infrastructures'
            },
            {
                id: 'schools',
                name: 'Écoles',
                icon: '🏫',
                description: 'Etablissements scolaires (primaires, secondaires)',
                type: 'Point',
                attributes: ['Nom', 'Type', 'code'],
                extent: 'Région de Tambacounda',
                scale: '1:100000',
                source: 'OSM / Données Éducation',
                lastUpdate: '2025-11-15',
                contact: 'Ministère Éducation'
            },
            {
                id: 'localities',
                name: 'Localités',
                icon: '🏘️',
                description: 'Villages, villes et localités',
                type: 'Point',
                attributes: ['NOM', 'ENTITY', 'ELEVATION', 'X_UTM', 'Y_UTM'],
                extent: 'Région complète',
                scale: '1:50000',
                source: 'Admin Data / Données Topographiques',
                lastUpdate: '2025-12-05',
                contact: 'IGN Sénégal'
            }
        ];
    }

    getCatalogHTML() {
        let html = '<div class="catalog-container">';
        html += '<h3>📚 Catalogue des Couches</h3>';
        html += '<div class="catalog-list">';

        this.catalogData.forEach(layer => {
            html += `
                <div class="catalog-item" data-layer="${layer.id}">
                    <div class="catalog-item-header">
                        <span class="catalog-icon">${layer.icon}</span>
                        <h4>${layer.name}</h4>
                    </div>
                    <p class="catalog-description">${layer.description}</p>
                    <div class="catalog-details">
                        <div class="catalog-detail-row">
                            <span class="label">Type:</span>
                            <span class="value">${layer.type}</span>
                        </div>
                        <div class="catalog-detail-row">
                            <span class="label">Échelle:</span>
                            <span class="value">${layer.scale}</span>
                        </div>
                        <div class="catalog-detail-row">
                            <span class="label">Source:</span>
                            <span class="value">${layer.source}</span>
                        </div>
                        <div class="catalog-detail-row">
                            <span class="label">Maj:</span>
                            <span class="value">${layer.lastUpdate}</span>
                        </div>
                    </div>
                    <details class="catalog-attributes" style="cursor: pointer;">
                        <summary style="font-size: 12px; color: #667eea; font-weight: 600;">📋 Attributs (${layer.attributes.length})</summary>
                        <ul style="margin: 8px 0; padding-left: 20px; font-size: 11px;">
                            ${layer.attributes.map(attr => `<li>${attr}</li>`).join('')}
                        </ul>
                    </details>
                </div>
            `;
        });

        html += '</div></div>';
        return html;
    }

    showCatalog() {
        const modal = document.createElement('div');
        modal.className = 'catalog-modal';
        modal.innerHTML = `
            <div class="catalog-modal-content">
                <button class="catalog-close-btn">&times;</button>
                ${this.getCatalogHTML()}
            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector('.catalog-close-btn').addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
}

if (typeof window !== 'undefined') {
    window.CatalogTool = CatalogTool;
}
