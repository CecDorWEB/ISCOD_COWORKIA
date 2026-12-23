# Configuration api_coworkia
L'API utilise des variables d'environnement pour les informations de connexion à la base de données (H2 Console).

# Init et installation
Avant de lancer le projet dans Eclipse :

Ajouter les variables de configurations:
Ouvrir Run > Run Configurations...
Sélectionner la configuration Spring Boot de l'application.
Onglet Environment.
Ajouter les variables suivantes :
  DB_URL=jdbc:h2:mem:coworkia
  DB_USER=choisir_votre_identifiant
  DB_PASSWORD=choisir_votre_mot_de_passe
  JWT_SECRET = clé secrète utilisée pour signer et vérifier les jetons JWT.
      # Instruction pour générer la clé JWT : 
      La clé doit être générée aléatoirement et contenir au minimum 32 octets (256 bits) pour l'algorithme HS256.
      Chaque installation peut utiliser sa propre clé. Il n'est pas nécessaire d'utiliser celle du développeur.
      Exemple de génération d'une clé en base64 avec PowerShell :
      ```bash
        $bytes = New-Object byte[] 32
        [System.Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
        $rng.GetBytes($bytes)
        $rng.Dispose()
        [Convert]::ToBase64String($bytes)
        **La clé s'affiche **
        ```
    Attention : la clé doit rester confidentielle et ne doit pas être enregistrée dans Git.
    
Appliquer les modifications puis lancer l'application.
Cette configuration permet de ne pas stocker les identifiants directement dans le fichier application.properties.

# Configuration CoworkiaWeb

# Init et installation
Après avoir cloné le repo git, installer les packages npm:

```bash
npm install
```

## Development server

Pour lancer le projet web :

```bash
ng serve --open
```
