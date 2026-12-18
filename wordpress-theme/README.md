# IGPA WordPress theme

The Next.js site in `../client`, rebuilt as a WordPress theme with editable content.

## Install

1. In WordPress, go to **Appearance > Themes > Add New > Upload Theme** and choose `igpa.zip`.
2. Activate it. The pages, menus, images and current content are imported automatically.

Use a new WordPress site, or back up first: activating sets the site name, the home page, the menus and the permalink format.
If anything is missing, run **Tools > Import IGPA content**. It does not change your edits.

Needs WordPress 6.4 or later and PHP 8.0 or later.

## Where to edit

| What | Where in the admin |
|---|---|
| Publications, commentary, projects, people, focus areas, events, news, podcast, videos | Their own menu items. Extra fields are in the **Details** box. |
| Page headings and the line under them | Pages: the **Details** box and the excerpt |
| Text on About, Privacy, Accessibility and Opportunities | Pages: the editor |
| Top menu and footer links | Appearance > Menus |
| Email, phone, address, profile PDF, newsletter tool, social accounts, spam protection, analytics, sample items | Settings > Institute details |
| Newsletter sign-ups | Subscribers |

Some layout text is still in the template files: the home page hero and figures, the About page sections and photos, the lists on How we work, Governance and Where we work, the partners list and logos, and the photo credits.

Sign-ups are saved under **Subscribers**. No email is sent until you add your newsletter tool's webhook address.

## Updating a site that already has the theme

Uploading a new version changes layout and features, but the import never overwrites saved content. Menus, page headings, photos and project details already in WordPress stay as they were. For a test site, the simplest way to get the new content is a fresh WordPress.

## Before launch

- Every address except igpa.org.np tells search engines not to list it. No setting is needed.
- Add the Cloudflare Turnstile keys, or the contact form has only a hidden-field and rate-limit check against spam.
- On each project, tick the people who worked on it, and set its status. Person pages show no projects until then.
- Set up outgoing email on the host.

## Changing the design

```
npm install
npm run build
```

`build` copies content, images and icons from `../client` (fonts only if it uses Noto; the hero image lives in the theme) and rebuilds `igpa/assets/css/theme.css`. It does not convert React pages: a layout change in `../client` must also be made in the matching PHP template.
