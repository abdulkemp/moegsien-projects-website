# Moegsien Projects website

Vue 3, JavaScript, Tailwind CSS 4, Vue Router, Vite.

## Run it
Needs Node.js 20.19 or newer.

    npm install
    npm run dev       # local preview while editing
    npm test          # enquiry form rules
    npm run build     # finished site in dist/
    npm run preview   # check the finished site

## Add the photographs
Copy them into `photos-original/`, keeping these names, then run `npm run dev` or `npm run build`:

| File | Shows | Used on |
|---|---|---|
| IMG_2221.jpeg | Lathe and machining workspace | Home hero, About, Services, gallery |
| IMG_2226.jpeg | Workshop overview | Home, About, Services, gallery, link previews |
| IMG_2223.jpeg | Milling machine and workpiece | About, Services, gallery |
| IMG_2317.jpeg | Machined components | Services, gallery |

The extension can be .jpg, .jpeg, .png or .webp (convert iPhone HEIC files to JPEG first).
Photos are resized to WebP and location data is removed. Check each one for customer names,
drawings or faces that should not be public.

To add more work, see the comments in `src/data/projects.js`.

## Before going live
- [ ] Contact number, email, WhatsApp number, street address, social links: `src/config/business.js`
- [ ] Photographs in `photos-original/`
- [ ] Official logo (replace `src/components/LogoMark.vue` and `public/favicon.svg`)
- [ ] Copy `.env.example` to `.env`; set `VITE_SITE_URL` (needed for the sitemap)
- [ ] Set `VITE_FORM_ENDPOINT` (see below) and send a real test enquiry with an attachment
- [ ] Read through the wording and correct anything that does not match how the business works
- [ ] If you collect enquiries online, add a POPIA privacy notice

## Making the form send (FormSubmit)
The form posts to FormSubmit using the address in `.env` (`VITE_FORM_ENDPOINT`), then FormSubmit emails
each enquiry to the inbox in that address. Rebuild after changing `.env`.

1. Build and open the site (`npm run dev`, or the live site) and send one test enquiry with a PDF and a photo.
2. FormSubmit emails you an activation link. Click it. Enquiries sent before activation are not kept.
3. Send a second test. Check the email arrives with both files attached (check the spam folder too).
4. FormSubmit then gives you a random code. Replace the email address in `VITE_FORM_ENDPOINT`
   (`https://formsubmit.co/ajax/<random code>`) and rebuild, so the address is not in the page.
5. If the email arrives without the files, the enquiry still lists their names in "files_sent_with_enquiry".
   Reply and ask for them, and move to a service that handles uploads (for example Formspree's paid plan).

FormSubmit does not keep uploaded files: the email is the only copy. The total per enquiry is 10 MB.

## Hosting on Firebase
`firebase.json` is ready. One-time setup: `npm install -g firebase-tools`, `firebase login`, then
`firebase init hosting` (choose your project; keep `dist` and answer No to the other questions)
or `firebase use --add`. To publish: set `VITE_SITE_URL` in `.env`, run `npm run build`, then
`firebase deploy --only hosting`. Add your own domain under Hosting > Add custom domain in the console.

## Client names
H&M Rubber Rollers, RPM (Milnerton) and B&G Displays are existing relationships. Add them to
`clients` in `src/config/business.js` only after each has agreed in writing.

## Where things are
    src/config      business details
    src/data        services, projects, page titles, navigation
    src/components  header, footer, buttons, cards, form, headings
    src/views       one file per page
    src/lib         form validation and sending
    scripts         photo optimisation, SEO files
