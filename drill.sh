#!/bin/bash

# Drill script - Automatically stage, commit, and push changes
# Usage: ./drill.sh [commit message]

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Starting drill sequence...${NC}"

# Check if we're in a git repository
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo -e "${RED}❌ Error: Not in a git repository${NC}"
    exit 1
fi

# Check if there are any changes to commit
if git diff-index --quiet HEAD --; then
    echo -e "${YELLOW}⚠️  No changes to commit${NC}"
    exit 0
fi

# Get current branch
CURRENT_BRANCH=$(git branch --show-current)
echo -e "${BLUE}📍 Current branch: ${CURRENT_BRANCH}${NC}"

# Stage all changes (including new files)
echo -e "${BLUE}📦 Staging all changes...${NC}"
git add .

# Check what's staged
STAGED_FILES=$(git diff --cached --name-status)
echo -e "${BLUE}📋 Staged files:${NC}"
echo "$STAGED_FILES"

# Generate commit message
if [ -n "$1" ]; then
    COMMIT_MSG="$1"
else
    # Auto-generate commit message based on changes
    COMMIT_MSG="Update: $(date '+%Y-%m-%d %H:%M:%S')"
    
    # Add more descriptive message based on file types
    if echo "$STAGED_FILES" | grep -q "frontend/"; then
        COMMIT_MSG="Frontend: $COMMIT_MSG"
    fi
    if echo "$STAGED_FILES" | grep -q "backend/"; then
        COMMIT_MSG="Backend: $COMMIT_MSG"
    fi
    if echo "$STAGED_FILES" | grep -q "\.jsx\|\\.js"; then
        COMMIT_MSG="Code: $COMMIT_MSG"
    fi
    if echo "$STAGED_FILES" | grep -q "\.css\|\\.html"; then
        COMMIT_MSG="UI: $COMMIT_MSG"
    fi
fi

echo -e "${BLUE}💬 Commit message: ${COMMIT_MSG}${NC}"

# Commit changes
echo -e "${BLUE}✅ Committing changes...${NC}"
if git commit -m "$COMMIT_MSG"; then
    echo -e "${GREEN}✅ Changes committed successfully${NC}"
else
    echo -e "${RED}❌ Failed to commit changes${NC}"
    exit 1
fi

# Check if upstream remote exists
if git remote get-url origin > /dev/null 2>&1; then
    echo -e "${BLUE}🚀 Pushing to origin...${NC}"
    
    # Push to current branch
    if git push origin "$CURRENT_BRANCH"; then
        echo -e "${GREEN}✅ Successfully pushed to origin/${CURRENT_BRANCH}${NC}"
    else
        echo -e "${RED}❌ Failed to push to origin${NC}"
        echo -e "${YELLOW}💡 You may need to set up the upstream remote or configure push settings${NC}"
        exit 1
    fi
else
    echo -e "${YELLOW}⚠️  No origin remote found${NC}"
    echo -e "${BLUE}🔧 Setting up origin remote automatically...${NC}"
    
    if git remote add origin https://github.com/xcel24/chat-app.git; then
        echo -e "${GREEN}✅ Origin remote added successfully${NC}"
        echo -e "${BLUE}🚀 Pushing to origin...${NC}"
        
        if git push -u origin "$CURRENT_BRANCH"; then
            echo -e "${GREEN}✅ Successfully pushed to origin/${CURRENT_BRANCH}${NC}"
        else
            echo -e "${RED}❌ Failed to push to origin${NC}"
            echo -e "${YELLOW}💡 Check your GitHub credentials and repository access${NC}"
            exit 1
        fi
    else
        echo -e "${RED}❌ Failed to add origin remote${NC}"
        exit 1
    fi
fi

echo -e "${GREEN}🎉 Drill sequence completed successfully!${NC}"
echo -e "${BLUE}📊 Summary:${NC}"
echo -e "   • Branch: ${CURRENT_BRANCH}"
echo -e "   • Commit: $(git rev-parse --short HEAD)"
echo -e "   • Message: ${COMMIT_MSG}"
