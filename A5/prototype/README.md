# City Guy – High-Fidelity Prototype

**Human-Computer Interaction | Assignment 5**

City Guy is a mobile-first web application designed to help people discover public spaces that match their personal needs and contribute to improving their city through reviews and issue reports.

## 1. Features

- Discover parks, cafés, facilities and activities.
- Search and filter places according to personal needs.
- View place details, ratings, reviews and photos.
- Explore simulated walking directions and arrival screens.
- Submit reviews with ratings, comments and photos.
- Report problems in public spaces.
- Receive rule-based recommendations through the AI Assistant.
- View personal contributions, report statuses and simulated feedback.
- Persist user contributions locally and reset the prototype for testing.

## 2. Technology Stack

| Technology | Purpose |
| --- | --- |
| React | User interface |
| TypeScript | Type-safe application logic |
| Vite | Development server and production build |
| Tailwind CSS | Styling and responsive design |
| React Router | Client-side navigation |
| Lucide React | Icons |
| React Context | Shared application state |
| LocalStorage | Local data persistence |

## 3. Prerequisites

Install the following software before running the application:

- **Node.js 24 LTS** (recommended for the Vite 8 development environment).
- **npm**, included with Node.js.
- **Git**, for cloning the repository.
- A modern browser such as Chrome, Edge, Firefox or Safari.
- Visual Studio Code (optional).

Downloads: [Node.js](https://nodejs.org/), [Git](https://git-scm.com/downloads), [VS Code](https://code.visualstudio.com/).

Open a terminal (PowerShell on Windows or Terminal on macOS/Linux) and verify the installation:

```sh
node --version
npm --version
git --version
```

If a command is not recognized, install the corresponding software and reopen the terminal.

## 4. Clone and Install

### Step 1 – Clone the repository

```sh
git clone https://github.com/ajdonker/CityGuy.git
cd CityGuy
```

If the prototype is on a feature branch rather than the default branch, switch to the branch containing Assignment 5 before continuing. Use `git branch -a` to list available branches.

### Step 2 – Enter the prototype directory

```sh
cd A5/prototype
```

All npm commands in this guide must be executed in this directory, which contains `package.json`.

If the repository is already cloned, skip Step 1. For example, on Windows:

```powershell
cd D:\HIC\CityGuy\A5\prototype
```

### Step 3 – Install dependencies

```sh
npm install
```

If a matching `package-lock.json` is committed inside `A5/prototype`, a clean reproducible installation can instead be performed with `npm ci`.

No separate backend, database, API key or environment file is required for the planned prototype architecture.

## 5. Run the Application

Start the development server:

```sh
npm run dev
```

Open the Local URL printed in the terminal, normally:

**http://localhost:5173/**

Keep the terminal running while using the application. Changes to source files are normally reflected automatically by Vite.

To stop the server, press `Ctrl+C` in the terminal.

## 6. Run on a Smartphone

### Option A – Mobile browser simulation

1. Open the application in Chrome or Edge.
2. Open Developer Tools (`F12` on Windows).
3. Toggle the device toolbar (`Ctrl+Shift+M` on Windows).
4. Select a smartphone or enter a viewport such as 390 × 844 pixels.
5. Refresh the page and test the interface.

### Option B – Physical smartphone

1. Connect the computer and smartphone to the same trusted Wi-Fi network.
2. Stop the existing development server if necessary.
3. Start Vite with network access:

```sh
npm run dev -- --host 0.0.0.0
```

4. Open the Network URL displayed by Vite on the smartphone, for example `http://192.168.1.105:5173/`. Use the actual IP address printed in your terminal.
5. Keep the computer and server running throughout the session.

If the connection fails, check the network, Windows Firewall and whether the Wi-Fi network blocks communication between devices. Allow access only on trusted private networks. Some browser capabilities, including direct camera and geolocation access, require HTTPS and may be unavailable over a local HTTP connection.

## 7. Using City Guy

### Discover a public place

Open Home, select a category or search for a place, specify personal needs, browse the results and open a suitable place. Use Get Directions to explore the simulated navigation flow.

### Submit a review

Open Contribute, select a place, choose Add Review, provide a rating and comment, optionally attach a photo, and submit. Check Profile > My Contributions > Posts to verify the saved review.

### Report a problem

Open Contribute, select a place, choose Add Report, enter the problem details and provide any requested location or photo information. Submit and check Profile > My Contributions > Reports.

### Use the AI Assistant

Open AI from the bottom navigation and describe your needs, for example:

> I am looking for a quiet park with benches and a drinking fountain.

Review the suggested places and open a recommendation to see more information.

### View contributions and feedback

Open Profile to view personal statistics, filter contributions and inspect simulated report statuses and feedback.

## 8. Data Persistence and Reset

User-generated data is stored in the browser's LocalStorage. Refreshing the page should preserve saved reviews, reports and chat history on the same browser and origin.

Data is not synchronized between devices or browsers. Changing the host or port may also result in a different storage area.

### Place and contribution photos

Every demo location has a bundled photograph under `public/images/`, so its default image does not depend on an external image service while running the prototype. These photographs illustrate the fictional demo locations; they are not actual participant uploads. [Photo sources and credits](public/images/credits.json) are included with the assets.

Each location also includes a distinct sample community photograph. The Photos tab combines the place photograph, actual review/report uploads, and the sample community photograph in a swipeable gallery with keyboard navigation and thumbnails. Image descriptions distinguish sample community photographs from actual uploads. Samples do not create reviews, change ratings, or require resetting LocalStorage.

Photos attached to saved reviews and reports are stored in LocalStorage with the contribution. The latest uploaded photos take priority in place previews, including search results and place details. The Photos tab includes uploads from both reviews and reports. Contribution cards display their own attached photos and use the bundled location photo when no attachment is available.

### User avatar

The demo user's athletic-style portrait is bundled at `public/images/user-avatar.jpg`. It is an AI-generated image of a fictional recreational runner in outdoor sportswear, with generation details recorded in `public/images/user-avatar.json`; it is not a photograph of an actual project participant or an Unsplash asset. A shared avatar component displays it in the header, user chat messages, profile, and the user's own reviews. Existing saved custom avatars take priority; saved users without an avatar receive the bundled portrait without resetting their data. If a custom image fails, the portrait is used instead, with initials as a final fallback.

The AI assistant uses a Doraemon image recolored blue-teal to match the assistant button (`cyan-700`) in chat messages and the thinking indicator. The edited avatar is bundled at `public/images/assistant-doraemon-cyan.png`; the previous whisker-edited image is preserved at `public/images/assistant-doraemon-bold.png`, and the original at `public/images/assistant-doraemon.png`. Its source, rights information, and edit prompts are recorded in `public/images/assistant-avatar.json`. The underlying character artwork is third-party copyrighted material, not an Unsplash photograph. If it cannot load, a matching blue-teal smile icon is shown instead; the user's portrait and the shared header remain unchanged.

To prepare for a new usability testing session:

1. Save the previous participant's observations and required evidence.
2. Open Profile > Reset prototype.
3. Confirm the reset.
4. Verify that the initial demo data has been restored.

The reset removes prototype data, including newly submitted contributions and saved chat history. Do not reset before collecting required testing evidence.

For debugging, inspect LocalStorage in browser Developer Tools > Application > Local Storage. The application uses the `city-guy:` key prefix. Keys may not appear until data is first saved.

## 9. Build and Check the Application

Run the linter:

```sh
npm run lint
```

Create a production build:

```sh
npm run build
```

The generated files are placed in `dist/`.

Preview the production build locally:

```sh
npm run preview
```

Open the URL printed in the terminal (normally `http://localhost:4173/`). The preview server is for local verification, not production hosting.

When deploying to a static hosting service, use `dist/` as the output directory and configure SPA fallback to `index.html` for React Router routes.

### Manual deployment to AWS Amplify Hosting

City Guy is a static React application. Deploy only the production files in `dist/`; no EC2 instance, backend, database, AWS access keys in the application, or server environment variables are needed.

1. Run `npm run lint` and `npm run build` from `A5/prototype` using Node.js 24.
2. Create a ZIP containing the **contents** of `dist/`. The archive must contain `index.html` directly at its root, alongside `assets/` and `images/`, not inside a `dist/` folder. Do not include source documents, interview folders, `node_modules/`, or the whole repository.
3. Sign in to the AWS console and open **Amplify Hosting > Create new app > Deploy without Git**. These instructions use the Amplify Hosting manual static-site workflow, not the new AWS Amplify source-code upload workflow.
4. Enter `city-guy` as the app name and `production` as the branch name. Select **Drag and drop**, upload the ZIP, and choose **Save and deploy**.
5. In the app's **Rewrites and redirects** settings, add the rule in [deployment/amplify-rewrites.json](deployment/amplify-rewrites.json) using the JSON text editor. It is a **200 rewrite**, not a 301 or 302 redirect. Keep it ahead of any default catch-all 404 rule. This serves `index.html` for client-side routes without rewriting JavaScript, CSS, or image requests.
6. Open the public HTTPS URL shown by Amplify. Open `/profile`, `/profile/contributions`, `/profile/feedback`, and `/places/central-park` directly and refresh each page to check routing. Confirm that photos and maps load, and that a test review survives a refresh.

Subsequent updates require a new production build and ZIP upload to the same Amplify app and branch. No GitHub connection or build commands in AWS are needed for this manual workflow.

LocalStorage remains per browser and origin. Existing data on `localhost:5173` is not transferred to the deployed site, and contributions are not shared across visitors or devices. Hosting the app does not send reports to public authorities or turn simulated features into backend services. Review the asset rights recorded in `public/images/` before public distribution. Hosting may incur AWS charges; check your account's billing settings and budget before deployment.

Official AWS guides: [Manual deployments](https://docs.aws.amazon.com/amplify/hosting/userguide/manual-deploys.html), [SPA rewrite rules](https://docs.aws.amazon.com/amplify/hosting/userguide/redirect-rewrite-examples.html#redirects-for-single-page-web-apps-spa).

## 10. Project Structure

```text
CityGuy/
└── A5/
    └── prototype/
        ├── public/          # Static assets and place images
        ├── src/
        │   ├── components/  # Reusable UI components
        │   ├── context/     # Shared application state
        │   ├── data/        # Mock data
        │   ├── hooks/       # React hooks
        │   ├── layouts/     # Mobile layout
        │   ├── pages/       # Application screens
        │   ├── services/    # Application and storage logic
        │   ├── types/       # TypeScript models
        │   ├── App.tsx      # Application routing
        │   ├── index.css    # Global styles
        │   └── main.tsx     # Application entry point
        ├── index.html
        ├── package.json
        ├── package-lock.json
        ├── README.md
        ├── tsconfig.json
        └── vite.config.ts
```

`node_modules/` and `dist/` are generated locally and should not be committed to Git. The lockfile should be committed alongside `package.json`.

## 11. Troubleshooting

| Problem | Solution |
| --- | --- |
| `npm` or `node` not recognized | Install Node.js and reopen the terminal. |
| `ENOENT` or missing `package.json` | Change to `A5/prototype` before running npm commands. |
| `Missing script: dev` | Verify that you are using the prototype's `package.json`. |
| Module not found | Run `npm install` in the prototype directory. |
| Port 5173 already in use | Use the alternative URL printed by Vite, or stop the other server. |
| Blank screen | Open the browser Console and check runtime errors; run `npm run build`. |
| Identifier already declared | Check for duplicated imports or components in the indicated source file. |
| Images not displayed | Verify the assets exist under `public/images/` and filenames match the mock data. |
| Data not visible after refresh | Verify the same browser, host and port are being used and check LocalStorage. |
| Smartphone cannot connect | Check Wi-Fi, firewall, actual Network URL and Vite's `--host` option. |

To reinstall dependencies when necessary, stop Vite and run the following from the prototype directory.

Windows PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

macOS/Linux:

```sh
rm -rf node_modules
npm install
```

Do not delete the lockfile as a routine troubleshooting step.

## 12. Prototype Scope and Limitations

This application is an academic high-fidelity prototype, not a production city service. Place data, navigation, AI recommendations, report processing and authority feedback are simulated. The prototype uses a demo user rather than a production authentication system. User data is stored locally, and reports are not sent to real public authorities. Do not rely on the prototype for actual navigation, accessibility verification or emergency reporting.

## 13. Usability Testing

Before testing with participants, verify the main task flows, mobile layout, form validation, persistence and reset behavior. Use the same initial prototype state for each participant and follow the Assignment 5 usability testing protocol. Keep signed consent forms and identifiable participant information private according to the agreed submission procedure.

---

Developed as part of the Human-Computer Interaction course at the University of Bologna.
