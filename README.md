# Neptune Aquatics Website

## 🛑 HOW TO PUT THIS ON THE INTERNET

You cannot just "drag and drop" these code files. Browsers cannot read them until they are "Built" (converted to HTML).

You have two options. **Option 1 is the easiest.**

---

### Option 1: The "No-Code" Way (Let Netlify Build It) 🏆
*Best for if you don't want to run commands on your computer.*

1.  **Upload to GitHub**:
    *   Create a free account on [GitHub.com](https://github.com).
    *   Download [GitHub Desktop](https://desktop.github.com/) and log in.
    *   Drag this project folder into GitHub Desktop to create a "Repository".
    *   Click "Publish Repository" to send it to the cloud.

2.  **Connect to Netlify**:
    *   Log in to [Netlify.com](https://www.netlify.com/).
    *   Click **"Add new site"** -> **"Import from an existing project"**.
    *   Choose **GitHub**.
    *   Select your `neptune-aquatics` repository.

3.  **Click "Deploy"**:
    *   Netlify will detect the code.
    *   **Build Command:** `npm run build` (Netlify fills this in automatically).
    *   **Publish Directory:** `dist` (Netlify fills this in automatically).
    *   Click **Deploy Site**.

**Netlify will now act as the "AI"**: It will take your code, build the HTML for you in the cloud, and publish it.

---

### Option 2: The "Manual Build" Way
*Use this if you want to drag-and-drop the final files manually.*

1.  **Install Node.js**: Download from [nodejs.org](https://nodejs.org/).
2.  **Open Terminal** in this folder.
3.  Type `npm install` and press Enter.
4.  Type `npm run build` and press Enter.
5.  **WAIT**: The computer will create a new folder called **`dist`**.
6.  **Drag ONLY the `dist` folder** into Netlify Drop.

---

## ⚠️ Important for Images

**Images must be in the `public` folder.**
Netlify is case-sensitive. `Logo.png` is NOT `logo.png`.
Please ensure your files in the `public` folder match these names exactly:

*   `logo.png`
*   `david-westbrook.jpg`
*   `steph-westbrook.jpg`
*   `oliver-lee.jpg`
*   `jacob-smith.jpg`
*   `stuart-mcleod.jpg`
*   `starfish-hydro.jpg`
*   `seahorse-hydro.jpg`
*   `octopus-hydro.jpg`
*   `stourview-hydro.jpg`
*   `atc-logo.png`
*   `swim-star.png`
*   `level-water.png`
*   `sta-mark.png`
*   `sta-logo.jpg`
*   `focus-awards.png`
