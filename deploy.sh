#!/usr/bin/env bash
#
# deploy.sh — One-command deploy for kamvamaq.github.io
#
# What this does:
#   1. Checks Git is installed
#   2. Sets your Git identity if it isn't set yet
#   3. Initializes the repo + connects it to GitHub (only if not already connected)
#   4. Stages, commits, and pushes everything in this folder
#
# Safe to run this every single time you want to publish an update —
# it figures out what's already set up and skips steps that aren't needed.
#
# USAGE:
#   ./deploy.sh "Your commit message here"
#
# If you don't pass a message, it uses a default one with today's date/time.

set -e  # stop immediately if any command fails

REPO_URL="https://github.com/kamvaMaq/kamvamaq.github.io.git"
GIT_NAME="Kamva Maqinana"
GIT_EMAIL="kmaqinana08@gmail.com"
BRANCH="main"
COMMIT_MSG="${1:-Update portfolio $(date '+%Y-%m-%d %H:%M')}"

echo "=============================================="
echo " Kamva Maqinana Portfolio — Deploy Script"
echo "=============================================="

# --- 1. Check Git is installed ---
if ! command -v git &> /dev/null; then
  echo ""
  echo "ERROR: Git is not installed or not on your PATH."
  echo "Download it from: https://git-scm.com/download/win"
  echo "Then restart VS Code and run this script again."
  exit 1
fi
echo "[OK] Git is installed ($(git --version))"

# --- 2. Set Git identity if missing ---
CURRENT_NAME=$(git config --global user.name || true)
CURRENT_EMAIL=$(git config --global user.email || true)

if [ -z "$CURRENT_NAME" ]; then
  git config --global user.name "$GIT_NAME"
  echo "[OK] Set Git username to: $GIT_NAME"
else
  echo "[OK] Git username already set: $CURRENT_NAME"
fi

if [ -z "$CURRENT_EMAIL" ]; then
  git config --global user.email "$GIT_EMAIL"
  echo "[OK] Set Git email to: $GIT_EMAIL"
else
  echo "[OK] Git email already set: $CURRENT_EMAIL"
fi

# --- 3. Initialize repo if this folder isn't one yet ---
if [ ! -d ".git" ]; then
  echo "[SETUP] No .git folder found — initializing a new repository here..."
  git init
  git branch -M "$BRANCH"
else
  echo "[OK] Git repository already initialized here"
fi

# --- 4. Connect the remote if it isn't already connected ---
if ! git remote get-url origin &> /dev/null; then
  echo "[SETUP] Connecting to GitHub remote: $REPO_URL"
  git remote add origin "$REPO_URL"
else
  CURRENT_REMOTE=$(git remote get-url origin)
  echo "[OK] Remote already connected: $CURRENT_REMOTE"
fi

# --- 5. Stage everything ---
echo ""
echo "[STAGING] Adding all files in this folder..."
git add .

# --- 6. Check if there's actually anything to commit ---
if git diff --cached --quiet; then
  echo "[INFO] No changes detected — nothing new to commit or push."
  echo "If you expected changes, make sure your updated files are in this folder."
  exit 0
fi

# --- 7. Commit ---
echo "[COMMIT] $COMMIT_MSG"
git commit -m "$COMMIT_MSG"

# --- 8. Push (try normal push first, fall back to force if needed) ---
echo ""
echo "[PUSH] Pushing to GitHub..."
if git push -u origin "$BRANCH" 2>/tmp/push_error.log; then
  echo "[OK] Pushed successfully."
else
  echo ""
  echo "[WARN] Normal push was rejected (this usually means GitHub has content"
  echo "       your local folder doesn't have history for)."
  read -p "Force-push and make GitHub match this folder exactly? [y/N] " CONFIRM
  if [[ "$CONFIRM" =~ ^[Yy]$ ]]; then
    git push -u origin "$BRANCH" --force
    echo "[OK] Force-pushed successfully."
  else
    echo "[CANCELLED] Push was not completed. No changes were sent to GitHub."
    exit 1
  fi
fi

echo ""
echo "=============================================="
echo " Done! Give GitHub Pages 1-2 minutes, then check:"
echo " https://kamvamaq.github.io"
echo " (hard refresh with Ctrl+F5 if it looks unchanged)"
echo "=============================================="
