---
outline: deep
---

# Git Cheatsheet

## Setup
```bash
# Configure your identity (once)
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

## Starting a Project
```bash
# Initialize a new repo
git init

# Clone an existing repo
git clone https://github.com/username/repo.git
```

## Basic Workflow
```bash
# Check status (what changed?)
git status

# Stage files for commit
git add filename.html       # Single file
git add .                   # All changed files

# Commit (save snapshot)
git commit -m "Add hero section"

# View commit history
git log --oneline
```

## Working with GitHub
```bash
# Connect to remote
git remote add origin https://github.com/username/repo.git

# Push to GitHub
git push -u origin main     # First time
git push                    # After first time

# Pull latest from GitHub
git pull origin main
```

## Branching
```bash
# Create and switch to new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Merge branch into main
git checkout main
git merge feature-name
```

## Common Scenarios

### Undo Changes (Before Commit)
```bash
# Discard changes to a file
git checkout -- filename.html

# Unstage a file (keep changes)
git reset HEAD filename.html
```

### Undo Last Commit (Keep Changes)
```bash
git reset --soft HEAD~1
```

## .gitignore
```
# Create a .gitignore file to exclude files
node_modules/
.DS_Store
*.log
.env
```

## GitHub Pages Deployment
```bash
# Push to main, then:
# Settings → Pages → Source: main → /root
# Your site: https://username.github.io/repo-name/
```

## Quick Reference

| Command | Purpose |
|---------|---------|
| `git init` | Start a new repo |
| `git status` | Check what changed |
| `git add .` | Stage all changes |
| `git commit -m "msg"` | Save a snapshot |
| `git push` | Upload to GitHub |
| `git pull` | Download from GitHub |
| `git log --oneline` | View commit history |
| `git clone URL` | Copy a repo |
| `git branch` | List branches |
| `git checkout -b name` | Create & switch branch |

## Commit Message Tips
-  `Add hero section with CTA buttons`
-  `Fix nav links not scrolling to sections`
-  `Style pricing cards with flexbox`
-  `update stuff`
-  `asdfgh`
-  `fix`
