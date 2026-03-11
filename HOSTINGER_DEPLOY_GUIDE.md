# Deploying 'Facialysis' to Hostinger

## 1. Prepare Your Files
You need a clean folder with **only** the necessary files to upload.

1.  Create a new folder on your Desktop called `facialysis-upload`.
2.  Copy everything from your `analysis` folder into `facialysis-upload`.
    *   *Note: Ensure `index.html`, `js/`, `css/`, `assets/`, etc., are all inside.*
3.  **Compress it:** Right-click the `facialysis-upload` folder -> **Send to** -> **Compressed (zipped) folder**.
    *   You will now have `facialysis-upload.zip`.

## 2. Upload to Hostinger

1.  Log in to your **Hostinger Dashboard**.
2.  Go to **Websites** -> Manage `facialysis.com`.
3.  On the left sidebar, find **Files** -> **File Manager**.
4.  Open **File Manager** (Access files for `facialysis.com`).
5.  Double-click part: **`public_html`**.
    *   *This is the root folder. Whatever is here shows up at facialysis.com*
6.  **Delete** the default `default.php` or `index.php` if you see one (only if it's the default "Under Construction" page).
7.  **Create the Folder:**
    *   Right-click in blank space -> **New Folder** -> Name it `analysis`.
    *   *Why? Because your localized links point to /analysis/. If you want it at the root (facialysis.com), skip this step and upload directly to public_html, but you might need to check your file paths.*
8.  Double-click into the new `analysis` folder.
9.  **Upload:**
    *   Click the **Upload** icon (arrow up) in the top right.
    *   Select **File**.
    *   Choose your `facialysis-upload.zip`.
10. **Extract:**
    *   Right-click `facialysis-upload.zip` -> **Extract** -> Extract to `.` (current directory).
    *   *Make sure the files are directly in `analysis`, not inside another sub-folder like `analysis/facialysis-upload/`.*

## 3. Verify Your Site

1.  Visit: **[https://facialysis.com/analysis/](https://facialysis.com/analysis/)**
2.  You should see your site!

## 4. Final Polish

*   **Test Payment:** Try buying with the Stripe test card (4242...).
*   **Test Success Page:** Ensure you come back to the "Thank You" page.
*   **Test PDF:** Ensure the report generates correctly.

🚀 **You are live!**
