// Provisionne la ressource Azure Static Web App pour ChatChouxGotchi.
// Déployé dans le resource group existant rg-minisites.

@description('Nom de la Static Web App.')
param name string = 'swa-chatchouxgotchi'

@description('Emplacement de la Static Web App. Free tier limité à certaines régions.')
@allowed([
  'westeurope'
  'westus2'
  'centralus'
  'eastus2'
  'eastasia'
])
param location string = 'westeurope'

@description('SKU de la Static Web App.')
@allowed([
  'Free'
  'Standard'
])
param sku string = 'Free'

resource staticWebApp 'Microsoft.Web/staticSites@2023-12-01' = {
  name: name
  location: location
  sku: {
    name: sku
    tier: sku
  }
  properties: {
    // Le déploiement du contenu est piloté par la pipeline Deploy (pas de repo lié ici).
    allowConfigFileUpdates: true
    stagingEnvironmentPolicy: 'Enabled'
  }
  tags: {
    project: 'ChatChouxGotchi'
    managedBy: 'bicep'
  }
}

@description('Nom de la Static Web App provisionnée.')
output staticWebAppName string = staticWebApp.name

@description('Hostname public par défaut.')
output defaultHostname string = staticWebApp.properties.defaultHostname
