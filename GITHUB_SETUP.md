# GitHub Authentication Setup

1. Create a Personal Access Token (PAT):
   - Go to GitHub.com and log in
   - Click your profile picture → Settings
   - Scroll to "Developer settings" (bottom left)
   - Click "Personal access tokens" → "Tokens (classic)"
   - Click "Generate new token" → "Generate new token (classic)"
   - Name: "secure-nextjs-app-token"
   - Select scopes:
     ✓ repo (all)
     ✓ workflow
   - Click "Generate token"
   - COPY THE TOKEN IMMEDIATELY (you won't see it again)

2. Use the token:
   ```bash
   git remote set-url origin https://{YOUR_PAT}@github.com/Aylos9er/Secure-next-js-app.git
   ```
   Replace {YOUR_PAT} with your actual token

3. Then push:
   ```bash
   git push -u origin main
   ```

Note: Keep your token secure and never share it. You can always create a new one if needed.
