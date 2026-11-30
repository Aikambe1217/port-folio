# Aikambe Portfolio (React + Vite)

Needs Node.js 20.19+ or 22.12+.

## Run
    npm install
    npm run dev

## Before publishing
1. Copy your photo to public/images/me.jpeg (in your old repo: src/Assets/me.jpeg).
2. In src/data/content.js add your public email and phone number.
3. Copy your CV to public/cv.pdf and set cv: './cv.pdf' in the same file.
4. Fill in each project's contribution, technologies, github link and image.
5. Send one test message through the contact form and check that it arrives.

## Deploy to GitHub Pages
    npm run deploy
This builds into dist/ and pushes it to the gh-pages branch of your repository.
In the repository settings, Pages should serve from the gh-pages branch.
