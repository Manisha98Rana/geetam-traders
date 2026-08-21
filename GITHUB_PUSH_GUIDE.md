# Step-by-Step Guide: Pushing Geetam Traders Project to GitHub

Follow these simple steps to publish your complete Geetam Traders project (Angular frontend, Express REST API, MySQL database, and styles) to GitHub.

---

## Step 1: Log in to GitHub
1. Open your browser and go to [https://github.com](https://github.com).
2. Log in to your GitHub account.

---

## Step 2: Create a New Repository on GitHub
1. Go to [https://github.com/new](https://github.com/new).
2. Fill in the repository details:
   - **Repository name**: `geetam-traders`
   - **Description**: `Complete Angular Website, Express REST API, MySQL Database & Dynamic Admin Panel for Geetam Traders`
   - **Public / Private**: Select **Public** or **Private**.
3. ⚠️ **IMPORTANT**: Do **NOT** check "Add a README file", "Add .gitignore", or "Choose a license". *(Our project already includes them).*
4. Click the green **Create repository** button.

---

## Step 3: Copy Your Repository URL
After creating the repository, GitHub displays your unique repository web address:
```
https://github.com/YOUR_USERNAME/geetam-traders.git
```
*(Copy this URL)*

---

## Step 4: Open Command Prompt / Terminal
1. Open **Command Prompt**, **PowerShell**, or VS Code Terminal.
2. Ensure your terminal is inside `D:\geetam-traders`:
```cmd
d:
cd \geetam-traders
```

---

## Step 5: Link Remote & Push Code

Run these 3 commands in your terminal one by one:

### Command 1: Link your GitHub repository
```bash
git remote add origin https://github.com/YOUR_USERNAME/geetam-traders.git
```
*(Replace `YOUR_USERNAME` with your actual GitHub username)*

### Command 2: Set main branch name
```bash
git branch -M main
```

### Command 3: Push code to GitHub
```bash
git push -u origin main
```

---

## Step 6: Verify on GitHub
1. Go back to your browser and refresh `https://github.com/YOUR_USERNAME/geetam-traders`.
2. You will see all 97 project files, folders (`server/`, `src/`, `database/`), documentation, and commit history uploaded!
