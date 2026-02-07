/**
 * Outil À Propos - Informations sur l'application
 */

class AboutTool {
    constructor() {
        this.appInfo = {
            name: 'Carto Web Tambacounda',
            version: '2.0.0',
            releaseDate: '2026-02-06',
            developer: 'DMB',
            description: 'Plateforme cartographique interactive pour la visualisation et l\'analyse des données géographiques de la région de Tambacounda, Sénégal.',
            features: [
                'Visualisation multi-couches interactive',
                'Système de filtrage avancé par attributs',
                'Recherche textuelle en temps réel',
                'Export de données en GeoJSON',
                'Outils de mesure cartographique',
                'Localisation GPS',
                '7 fonds de carte disponibles',
                'Catalogue de couches détaillé',
                'Interface responsive et accessible'
            ],
            technologies: [
                'Leaflet.js (bibliothèque cartographique)',
                'JavaScript ES6+',
                'CSS3 avec animations',
                'GeoJSON pour les données',
                'CartoDB, OpenStreetMap, Esri (fonds de carte)',
                'FontAwesome (icônes)'
            ],
            credits: [
                'Leaflet - Cartographie interactive',
                'CartoDB - Fonds de carte',
                'OpenStreetMap - Données géographiques',
                'Esri - Imagerie satellite',
                'IGN Sénégal - Données administratives',
                'QGIS2Web - Conversion de données'
            ],
            contact: 'Made by DMB',
            website: '#',
            email: 'info@dmb.local',
            license: 'Propriétaire - Tous droits réservés',
            disclaimer: 'Cette application est fournie à titre informatif. Les données affichées peuvent ne pas être à jour. Pour les usages officiels, veuillez vérifier auprès des autorités compétentes.'
        };
    }

    getAboutHTML() {
        let html = `
            <div class="about-container">
                <div class="about-header">
                    <h2>🗺️ ${this.appInfo.name}</h2>
                    <p class="about-version">Version ${this.appInfo.version}</p>
                </div>

                <div class="about-section">
                    <h3>📝 Description</h3>
                    <p>${this.appInfo.description}</p>
                </div>

                <div class="about-section">
                    <h3>⭐ Fonctionnalités</h3>
                    <ul class="about-list">
                        ${this.appInfo.features.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                </div>

                <div class="about-section">
                    <h3>🛠️ Technologies Utilisées</h3>
                    <ul class="about-list">
                        ${this.appInfo.technologies.map(t => `<li>${t}</li>`).join('')}
                    </ul>
                </div>

                <div class="about-section">
                    <h3>🙏 Crédits et Attribution</h3>
                    <ul class="about-list about-credits">
                        ${this.appInfo.credits.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>

                <div class="about-section">
                    <h3>👤 À Propos du Développeur</h3>
                    <p><strong>Développeur:</strong> ${this.appInfo.developer}</p>
                    <p><strong>Email:</strong> <a href="mailto:${this.appInfo.email}">${this.appInfo.email}</a></p>
                    <p class="about-made-by"><strong>💼 Made by ${this.appInfo.developer}</strong></p>
                </div>

                <div class="about-section">
                    <h3>⚖️ Licence & Disclaimer</h3>
                    <p><strong>Licence:</strong> ${this.appInfo.license}</p>
                    <p class="about-disclaimer" style="font-style: italic; color: #666;">
                        ⚠️ ${this.appInfo.disclaimer}
                    </p>
                </div>

                <div class="about-section">
                    <h3>📅 Informations Techniques</h3>
                    <p><strong>Date de release:</strong> ${this.appInfo.releaseDate}</p>
                    <p><strong>Région de couverture:</strong> Tambacounda, Sénégal</p>
                    <p><strong>Système de projection:</strong> WGS84 (EPSG:4326)</p>
                </div>

                <div class="about-footer">
                    <p style="text-align: center; color: #999; font-size: 12px;">
                        © 2025-2026 ${this.appInfo.developer} | Plateforme Cartographique Tambacounda
                    </p>
                </div>
            </div>
        `;
        return html;
    }

    showAbout() {
        const modal = document.createElement('div');
        modal.className = 'about-modal';
        modal.innerHTML = `
            <div class="about-modal-content">
                <button class="about-close-btn">&times;</button>
                ${this.getAboutHTML()}
            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector('.about-close-btn').addEventListener('click', () => {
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
    window.AboutTool = AboutTool;
}
