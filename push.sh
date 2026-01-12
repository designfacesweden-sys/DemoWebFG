#!/bin/bash

# Push script med credential prompt
cd /Users/starlink/Desktop/WebRepo/FgWebsiteDemo

echo "⬆️  Pushar till GitHub..."
echo "Du kommer att bli ombedd om credentials:"
echo "Username: designfacesweden-sys"
echo "Password: Använd din Personal Access Token (inte lösenordet)"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Push lyckades!"
    echo ""
    echo "📝 Aktivera GitHub Pages:"
    echo "1. Gå till: https://github.com/designfacesweden-sys/FgWebsiteDemo"
    echo "2. Settings → Pages"
    echo "3. Source: main branch, / (root) folder"
    echo "4. Spara"
    echo ""
    echo "🌐 Din webbplats kommer att vara live på:"
    echo "   https://designfacesweden-sys.github.io/FgWebsiteDemo/"
else
    echo ""
    echo "❌ Push misslyckades."
    echo ""
    echo "💡 Skapa en Personal Access Token:"
    echo "1. Gå till: https://github.com/settings/tokens"
    echo "2. Generate new token (classic)"
    echo "3. Scope: repo"
    echo "4. Kopiera token och använd som lösenord"
fi

