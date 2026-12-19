# LawFirmApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.3.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Contact form

The contact form posts to `/api/contact`, which emails each enquiry to the firm through [Resend](https://resend.com). The logic is in `src/server/contact.ts`. On Vercel it runs as the function in `api/contact.ts`; locally and on any Node host it runs from the Express server in `src/server.ts`.

Set these environment variables (see `.env.example`):

| Variable | Required | What it does |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Resend API key. Without it the form shows an error and nothing is sent. |
| `CONTACT_TO_EMAIL` | No | Inbox for enquiries. Defaults to the firm email in `firm.ts`. |
| `CONTACT_FROM_EMAIL` | No | Sender, on a domain verified in Resend. The default test sender only delivers to the Resend account owner's email. |

Each email's Reply-To is the visitor's address, so the firm can answer straight from its inbox. A hidden honeypot field and a small per-IP limit cut down spam.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
