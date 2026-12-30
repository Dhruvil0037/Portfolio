# Dhruvil Dhamecha, portfolio

My portfolio. Project cards spiral into a 3D ring, the page zooms out from one project to all of them, and every project has its own case study.

Live at [dhruvilportfolio.vercel.app](https://dhruvilportfolio.vercel.app)

## Built with

Next.js 16 (App Router), React 19, TypeScript, GSAP, Lenis, a small WebGL shader for the background, and Resend for the contact form. Styles are plain CSS.

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev
```

The site runs without any keys. The contact form needs two:

| Variable         | What it does                           |
| ---------------- | -------------------------------------- |
| `RESEND_API_KEY` | Sends the contact form email           |
| `CONTACT_EMAIL`  | The inbox that receives those messages |

The other variables in `.env.example` are optional.

## How it works

- **Content first.** Every section and case study is server-rendered HTML. The motion code loads afterwards and animates what is already there, so the page reads fine without JavaScript.
- **Projects open in place.** Clicking one grows it from its picture into a window, and the address changes to its real page. Sharing, reloading and the back button all work.
- **Reduced motion is respected.** Visitors who ask for less motion get the same layout, standing still.

## Where things are

| Folder        | What is in it                                             |
| ------------- | --------------------------------------------------------- |
| `lib/*.ts`    | All the content: projects, jobs, skills, questions, links |
| `lib/motion/` | Animation, one file per part of the page                  |
| `components/` | The sections                                              |
| `app/`        | Pages, sitemap, robots, llms.txt and metadata             |
| `actions/`    | The contact form's server action                          |

To add a project, add it to `lib/projects.ts` and put its screenshot in `images/`, then run `npm run images`. Past seven, the project wall zooms out a second time to show them all.

## License

[MIT](LICENSE)
