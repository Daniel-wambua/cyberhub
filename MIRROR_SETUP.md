# 🔄 GitLab to GitHub README Mirror Setup

This guide will help you set up automatic mirroring of README.md from GitLab to GitHub.

## 📋 What You Need

1. Your GitLab repository: `gitlab.com/richie-havoc/cyberhub`
2. Your GitHub repository: `github.com/Daniel-wambua/cyberhub`
3. SSH private key (already generated at `~/.ssh/id_ed25519`)

---

## 🚀 Setup Instructions

### Step 1: Add SSH Key to GitHub

1. Copy your SSH **PUBLIC** key:
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

2. Go to your GitHub repository: https://github.com/Daniel-wambua/cyberhub
3. Click **Settings** → **Deploy keys**
4. Click **Add deploy key**
5. Title: `GitLab CI Mirror`
6. Paste your **PUBLIC** key
7. ✅ **Check "Allow write access"** (important!)
8. Click **Add key**

---

### Step 2: Add SSH Private Key to GitLab CI/CD Variables

1. Copy your SSH **PRIVATE** key:
   ```bash
   cat ~/.ssh/id_ed25519
   ```
   ⚠️ **Copy the entire key including `-----BEGIN` and `-----END` lines**

2. Go to your GitLab repository: https://gitlab.com/richie-havoc/cyberhub
3. Click **Settings** → **CI/CD**
4. Expand **Variables** section
5. Click **Add variable**
6. Fill in:
   - **Key**: `GITHUB_SSH_PRIVATE_KEY`
   - **Value**: Paste your entire private key
   - **Type**: File
   - **Environment scope**: All
   - ✅ **Check "Protected"**
   - ✅ **Check "Masked"** (if available)
7. Click **Add variable**

---

### Step 3: Create Empty GitHub Repository (if not exists)

If your GitHub repo doesn't exist yet:
```bash
# On GitHub, create the repository at:
# https://github.com/new
# Repository name: cyberhub
# Make it public or private (your choice)
# DON'T initialize with README (we'll push from GitLab)
```

Then initialize it with a commit:
```bash
cd /tmp
git clone git@github.com:Daniel-wambua/cyberhub.git
cd cyberhub
echo "# CyberHub" > README.md
git add README.md
git commit -m "Initial commit"
git push origin main
```

---

### Step 4: Push .gitlab-ci.yml to GitLab

```bash
cd /home/havoc/Documents/Cooler
git add .gitlab-ci.yml
git commit -m "Add GitLab CI/CD for README mirroring to GitHub"
git push origin main
```

---

### Step 5: Test the Mirror

1. Make a change to your README.md locally
2. Commit and push to GitLab:
   ```bash
   git add README.md
   git commit -m "Test README mirror"
   git push origin main
   ```

3. Watch the pipeline:
   - Go to: https://gitlab.com/richie-havoc/cyberhub/-/pipelines
   - You should see a running pipeline
   - It will automatically push README.md to GitHub

---

## 🎯 How It Works

1. **Trigger**: Pipeline runs ONLY when README.md changes
2. **Clone**: Clones your GitHub repository
3. **Copy**: Copies the updated README.md from GitLab
4. **Push**: Commits and pushes to GitHub
5. **Smart**: Skips if no changes detected

---

## 🔍 Troubleshooting

### Pipeline fails with "Permission denied"
- Make sure you added the **private key** to GitLab CI/CD variables
- Ensure "Allow write access" is checked on GitHub deploy key

### Pipeline doesn't run
- Check that you're on the `main` branch
- Verify README.md was actually changed in the commit

### SSH key errors
- Regenerate SSH key and add to both GitHub and GitLab:
  ```bash
  ssh-keygen -t ed25519 -C "wambuahdaniel@gmail.com" -f ~/.ssh/gitlab_to_github -N ""
  ```

---

## ✅ Success Indicators

- ✅ GitLab pipeline shows green checkmark
- ✅ GitHub repository has updated README.md
- ✅ GitHub commit shows "Auto-sync README.md from GitLab"

---

## 🎉 Benefits

- **Automatic**: Updates GitHub whenever you change README on GitLab
- **Fast**: Only syncs the README file (seconds)
- **Reliable**: Uses GitLab's built-in CI/CD
- **Free**: No external services needed
- **Smart**: Only runs when README.md actually changes

---

## 📝 Notes

- The mirror only works for the `main` branch
- Changes to README.md on GitHub will be overwritten by GitLab
- Use `[skip ci]` in commit message to avoid triggering on GitHub
- GitLab is the source of truth for README.md
