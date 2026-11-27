# Stephen Obeng — Portfolio

A static portfolio site for Stephen Obeng, Health Tech Business Analyst and Registered Nurse.

## Structure

```
portfolio/
├── index.html
├── README.md
├── .gitignore
├── ASSET-CREDITS.md
├── css/
│   ├── base.css      (design tokens, reset, typography primitives)
│   └── style.css     (layout and components)
├── js/
│   └── script.js     (mobile menu, scroll reveal, contact form)
└── assets/
    ├── images/profile.jpg
    └── documents/Stephen-Obeng-CV.pdf
```

## Local preview

Open `index.html` in a browser, or run a small local server from this folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Publishing to GitHub Pages

1. Create a repository on GitHub (for example `portfolio`).
2. Upload the contents of this folder to the repository root — `index.html` must sit at the root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. The site publishes at `https://<username>.github.io/<repository>/`. First publish can take a minute.

All paths are relative, so the site works from a repository subfolder as well as a custom domain.

## Editing

- Text lives directly in `index.html`.
- Colours, spacing and type scale are CSS custom properties at the top of `css/base.css`.
- Contact form posts to Formspree endpoint `moedbrek`; change the `action` attribute on `#contact-form` to use a different endpoint.

## Notes

- The three case studies are capstone analyst projects using simulated client scenarios. Client names are withheld.
- The CV in `assets/documents/` omits the home address and professional registration number; both are available on request.
