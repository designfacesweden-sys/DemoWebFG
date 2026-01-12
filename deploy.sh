#!/bin/bash

# Deployment script för FgWebsiteDemo
# Detta script pushar koden till GitHub och aktiverar GitHub Pages

echo "🚀 Startar deployment..."

# Kontrollera att vi är i rätt katalog
if [ ! -f "index.html" ]; then
    echo "❌ Error: index.html hittades inte. Kör scriptet från projektets root-katalog."
    exit 1
fi

# Kontrollera git status
echo "📋 Kontrollerar git status..."
git status

# Lägg till alla ändringar
echo "➕ Lägger till alla filer..."
git add -A

# Commit om det finns ändringar
if ! git diff --staged --quiet; then
    echo "💾 Committar ändringar..."
    git commit -m "Deploy: Uppdaterad webbplats"
fi

# Kontrollera remote
echo "🔗 Kontrollerar remote repository..."
REMOTE_URL=$(git remote get-url origin 2>/dev/null || echo "")

if [ -z "$REMOTE_URL" ]; then
    echo "❌ Ingen remote konfigurerad. Lägg till en remote först:"
    echo "   git remote add origin https://github.com/DITT-ANVÄNDARNAMN/FgWebsiteDemo.git"
    exit 1
fi

echo "📍 Remote: $REMOTE_URL"

# Pusha till GitHub
echo "⬆️  Pushar till GitHub..."
if git push -u origin main; then
    echo "✅ Kod pushad till GitHub!"
    echo ""
    echo "📝 Nästa steg:"
    echo "1. Gå till: $(echo $REMOTE_URL | sed 's/\.git$//')"
    echo "2. Klicka på 'Settings' → 'Pages'"
    echo "3. Välj 'Deploy from a branch'"
    echo "4. Branch: main, Folder: / (root)"
    echo "5. Spara"
    echo ""
    echo "🌐 Din webbplats kommer att vara live på:"
    REPO_NAME=$(echo $REMOTE_URL | sed 's/.*github.com\///' | sed 's/\.git$//')
    USERNAME=$(echo $REPO_NAME | cut -d'/' -f1)
    echo "   https://${USERNAME}.github.io/FgWebsiteDemo/"
else
    echo "❌ Push misslyckades. Kontrollera dina GitHub-credentials."
    echo ""
    echo "💡 Tips:"
    echo "- Använd en Personal Access Token istället för lösenord"
    echo "- Skapa token på: https://github.com/settings/tokens"
    echo "- Välj scope: 'repo'"
    exit 1
fi

echo "✅ Deployment klar!"

