export interface CaseStudy {
    summary: string;
    imageAlt?: string;
    imageCaption?: string;
    compact?: boolean;
    example?: { caption: string; rows: [string, string][] };
    portrait?: boolean;
    landscapeFrame?: boolean;
    problem: string;
    workflow: string;
    steps: [string, string][];
    flowCaption: string;
    decisions: [string, string][];
    verification: string;
    checks?: string[];
    evidence: [string, string][];
    status: string;
}

export const caseStudies: Record<string, CaseStudy> = {
    "outdoor-reflections": {
        "summary": "I built an offline-first editor that saves writing and sketches in the browser and syncs pending edits when the connection returns.",
        "imageAlt": "Outdoor Reflections landing page with a sample journal entry containing writing and a sketch",
        "imageCaption": "Outdoor Reflections shows writing and sketches together in a single entry.",
        "problem": "A connection can disappear while someone is writing or sketching outdoors. I built the editor, local persistence, and sync flow so a saved entry can be reopened on the same device while offline and uploaded later.",
        "workflow": "After a short pause in editing, the browser saves the entry to IndexedDB and marks it as pending. When the connection returns, the sync client sends pending changes to the NestJS API and reconciles the server response with edits still on the device.",
        "steps": [
            [
                "Editor",
                "Write or sketch"
            ],
            [
                "IndexedDB",
                "Save locally"
            ],
            [
                "Sync client",
                "Send pending edits"
            ],
            [
                "NestJS API",
                "Reconcile with PostgreSQL"
            ]
        ],
        "flowCaption": "The editor saves locally first. Saving to the account happens when sync can run.",
        "decisions": [
            [
                "Autosave locally before syncing",
                "Saving to IndexedDB after a short pause keeps network latency out of the editor. It also makes pending changes explicit so the client can retry after an interruption."
            ],
            [
                "Keep drawings as SVG paths",
                "Each stroke is stored as a path with its colour. That lets drawings scale with the editor and travel in the same entry payload as the writing."
            ],
            [
                "Reconcile updates per entry",
                "The API checks ownership and edit timestamps before applying updates. It reports mixed outcomes so one rejected entry does not discard the rest of the batch."
            ]
        ],
        "verification": "I covered several failure cases in the sync tests on the development branch.",
        "checks": [
            "After a deletion syncs, retry both the deletion and an older copy of the entry. The stored deletion marker should remain, with the encrypted content cleared.",
            "Send a valid encrypted entry and invalid plaintext entries in the same batch. The valid entry should save, and the API should report the rejected entries.",
            "Deliver an older sync acknowledgement after a local deletion. The deletion should stay pending on the device."
        ],
        "evidence": [
            [
                "Backend integration tests",
                "blob/dev/backend/src/reflections/sync/sync.service.integration.spec.ts"
            ],
            [
                "Frontend sync tests",
                "blob/dev/frontend/lib/context/authContext.sync.test.tsx"
            ]
        ],
        "status": "The deployed version supports writing and sketching offline, then syncing to an account. The development branch adds browser-side encryption for entry content and tests for encrypted sync and deletion handling."
    },
    "photography-app": {
        summary: "I built a shared web and mobile upload flow that turns camera metadata and GPS coordinates into searchable photo details.",
        imageAlt: "Photography Sharing & Search interface showing the discovery feed and photo tools",
        imageCaption: "The discovery feed brings photo previews and search controls together.",
        landscapeFrame: true,
        problem: "Finding photos taken with particular equipment or exposure settings is difficult when those details are missing or buried in the image file. I built an upload and discovery workflow that lets photographers review those details before publishing.",
        workflow: "Expo reads available EXIF data when someone selects a photo. After review, the client sends the image and its metadata to Django. The API stores the file in S3 and puts searchable metadata and coordinates in PostgreSQL with PostGIS.",
        steps: [["Expo client", "Select a photo"], ["EXIF form", "Review camera and location data"], ["Django API", "Handle the authenticated upload"], ["S3 and PostGIS", "Store media and searchable details"]],
        flowCaption: "The image and its searchable details are stored separately.",
        decisions: [
            ["Treat EXIF as a starting point", "Metadata can be missing, wrong, or removed during editing. Letting photographers correct it makes searching less dependent on the original file."],
            ["Return exact matches first", "Several camera and exposure filters can narrow the results sharply. The API keeps exact matches first and fills sparse results with related photos."],
            ["Keep platform-specific auth at the boundary", "The Expo app shares its main screens across platforms. The browser uses secure cookies while native clients use Expo SecureStore."],
        ],
        verification: "The README records walkthroughs for uploading a photo, filtering by camera details, and viewing a published portfolio. The search implementation is linked below for inspecting exact matching and fallback ranking.",
        evidence: [["Recorded walkthroughs", "blob/main/README.md#product-walkthrough"], ["Search implementation", "blob/main/backend/media/lib/PhotoManager.py"]],
        status: "The prototype supports accounts, uploads, portfolios, and camera-based search. The README records Android upload failures, untested iOS behaviour, and proximity ranking that still needs refinement.",
    },
    sivter: {
        summary: "I brought TMDB search and streaming availability into one interface, then added account-owned favourites and watchlists with Prisma and PostgreSQL.",
        imageAlt: "Sivter home page showing film and television discovery sections",
        imageCaption: "Sivter groups trending and popular titles in the discovery view.",
        problem: "Finding something to watch often means switching between services to look up a film and see where it is available. I built a Next.js interface for discovery and a separate account flow for saving titles.",
        workflow: "Next.js pages display search results, title details, and availability from TMDB. When a signed-in user saves a title or adds it to a watchlist, the application’s own API persists the account data through Prisma.",
        steps: [["Next.js", "Browse or search"], ["TMDB API", "Fetch details and availability"], ["Account API", "Save favourites and watchlists"], ["PostgreSQL", "Persist account data"]],
        flowCaption: "Film metadata comes from TMDB. The application stores each user’s saved lists.",
        decisions: [
            ["Separate film data from account data", "TMDB supplies the catalogue and availability. PostgreSQL handles what belongs to a signed-in user, such as favourites and watchlists."],
            ["Model favourites and watchlists separately", "A favourite is a quick save. A watchlist lets users group titles for later, so the two actions have separate flows."],
            ["Use server rendering for discovery pages", "Next.js gave me a way to render film pages on the server while keeping interactions such as adding a title to a list in the interface."],
        ],
        verification: "The README shows account creation, saving favourites, and creating and editing watchlists. It lists Jest and React Testing Library in the stack.",
        evidence: [["Recorded demonstrations", "blob/master/README.md#demonstration"], ["Documented limitations", "blob/master/README.md#known-issues"]],
        status: "The demo covers search, title details, and watchlists. The README notes that password recovery and mobile responsiveness are missing, and the watchlist picker fetches its data each time it opens.",
    },
    "ra-set-finder": {
        summary: "I built a Chrome extension that reads DJ lineups from Resident Advisor and finds related YouTube sets, with an Express proxy and a browser-side cache.",
        imageAlt: "RA Set Finder demonstration on a Resident Advisor event page",
        imageCaption: "The extension surfaces related sets on the event page where people discover the lineup.",
        problem: "When I came across an unfamiliar DJ on an event listing, I had to search for their sets separately. I built an extension that brings that search into the event page.",
        workflow: "The extension extracts DJ names from the event page and looks for cached results. For a cache miss, it asks the Express backend to query the YouTube Data API, then saves the results in Chrome storage.",
        steps: [["Event page", "Read the lineup"], ["Chrome storage", "Check for saved results"], ["Express proxy", "Search YouTube on a cache miss"], ["Extension UI", "Show the related sets"]],
        flowCaption: "Cached results can be reused without another YouTube request.",
        decisions: [
            ["Read the event page directly", "The extension uses the lineup already shown to the user, so they can discover sets without re-entering artist names."],
            ["Keep the YouTube key server-side", "The Express proxy handles the authenticated API request. The browser extension receives the results without carrying the key."],
            ["Cache results locally", "Chrome storage cuts repeat requests for the same results, which matters when the YouTube API has a daily quota."],
        ],
        verification: "The README includes a recording of the extension on an event page, local installation steps, and the frontend and backend test tools. The installation instructions let readers try the workflow themselves.",
        evidence: [["Project demo and local setup", "blob/main/README.md#setup-locally"], ["Testing tools and stack", "blob/main/README.md#technical-stack"]],
        status: "The extension is available to load locally as an unpacked Chrome extension. It has no Chrome Web Store listing, and uncached searches are subject to the YouTube API quota.",
    },
    "lrs-exterior-services": {
        summary: "I built a mobile-friendly quote enquiry flow that connects a React form to an Express email endpoint, plus an interactive before-and-after gallery.",
        imageAlt: "Mobile screenshot of the LRS Exterior Services homepage",
        imageCaption: "The mobile homepage puts the enquiry link alongside an introduction to the services.",
        portrait: true,
        problem: "The business needed a way for people to see examples of its exterior cleaning work and submit a quote enquiry with enough detail for a follow-up.",
        workflow: "The React form collects contact details, a service choice, and a message, then posts the enquiry to Express. The controller checks required fields before handing the email to Nodemailer.",
        steps: [["React form", "Collect enquiry details"], ["Contact endpoint", "Validate required fields"], ["Nodemailer", "Send the enquiry"], ["Form feedback", "Show the submission result"]],
        flowCaption: "The browser submits the form, and the server handles validation and email delivery.",
        decisions: [
            ["Validate on the server as well as in the form", "The form can flag entry problems early, while Express checks required fields before attempting to send the email."],
            ["Send enquiries straight to the business", "Nodemailer routes the message to the configured inbox and sets the sender’s email as the reply-to address."],
            ["Make results easy to compare", "The gallery pairs before-and-after photos in an interactive comparison control so users can inspect the same area in both images."],
        ],
        verification: "The README documents the Vite and React Testing Library setup. The linked form and controller show the client submission, the missing-field response, and the email handoff.",
        evidence: [["Testing setup", "blob/main/README.md"], ["Quote form implementation", "blob/main/src/lib/components/QuoteForm.tsx"], ["Contact controller", "blob/main/backend/controllers/contactController.js"]],
        status: "The live site showcases the services and before-and-after gallery. The quote form is implemented to send enquiries through the configured backend email transport.",
    },
    "live-quote-blotter": {
        summary: "I built a React and TypeScript take-home for monitoring mock FX options quotes and confirming an eligible quote as updates arrive.",
        imageAlt: "Live Quote Blotter desktop table showing simulated FX quotes, prices, and quote statuses",
        imageCaption: "The running take-home shows quotes supplied by its mock API.",
        problem: "A quote can change while someone is deciding whether to accept it. The interface needs to surface current prices and avoid changing a completed quote back into something the user can act on.",
        workflow: "The client loads the initial requests for quote, then subscribes to updates from the mock API. Updates are matched by request ID. The client ignores repeated or older sequence numbers and preserves completed states. Accepting a quote opens a confirmation dialog and sends a request to the mock API.",
        steps: [["Initial fetch", "Load the quote book"], ["Event subscription", "Receive mock quote updates"], ["State rules", "Check sequence and status"], ["Confirm action", "Accept an eligible quote"]],
        flowCaption: "Both incoming updates and the accept flow use the quote’s current state.",
        decisions: [
            ["Keep state local to the page", "Quotes, filters, dialog state and feedback belong to one screen. I kept them in React state and moved filtering, sorting and eligibility rules into pure helpers."],
            ["Guard against delayed events", "An update with an equal or lower sequence number is ignored. Terminal states such as Accepted, Rejected and Expired also remain protected against later status updates."],
            ["Distinguish stale from expired", "A stale price stays eligible if it otherwise meets the take-home criteria. An expired quote cannot be accepted, and expiry is evaluated against the UTC calendar date."],
            ["Make confirmation usable by keyboard", "The dialog takes focus, keeps Tab inside, and supports Escape when a request is not pending. Success and error feedback are announced through live regions."],
        ],
        verification: "The repository documents unit and end-to-end test commands and the acceptance rules. The example below illustrates how the client handles stale events and protects final states.",
        example: {
            caption: "Illustrative updates for the same quote",
            rows: [
                ["A quote arrives at sequence 12", "Show the newer quote and its current price."],
                ["A delayed update arrives at sequence 11", "Keep sequence 12 and ignore the older update."],
                ["An acceptance update puts the quote in a terminal state", "Show Accepted. A later Quoted update cannot make it actionable again."],
            ],
        },
        evidence: [["Live update and acceptance rules", "blob/main/README.md#behaviour-and-edge-cases"], ["Local setup and test commands", "blob/main/README.md#setup"]],
        status: "The take-home runs locally against a mock API. The README lists focus restoration after the dialog closes, better fetch retries, and broader failure and stale-state coverage as follow-up work.",
    },
    "task-list-api": {
        summary: "I built a GraphQL take-home for managing task lists and tasks, with Zod validation, typed errors, and PostgreSQL persistence.",
        imageAlt: "GraphiQL showing a task query and the API’s paginated JSON response",
        imageCaption: "A live GraphQL query against locally seeded sample tasks returns three items and indicates that another page is available.",
        compact: true,
        problem: "I was learning GraphQL as I built the exercise. I split the schema by domain and kept setup repeatable with Docker Compose and Prisma.",
        workflow: "GraphQL Yoga serves a Pothos schema. Zod checks the input, then resolvers read and write task data through Prisma.",
        steps: [["GraphQL request", "Query or mutate tasks"], ["Zod", "Validate input"], ["Resolvers", "Apply task rules"], ["PostgreSQL", "Persist through Prisma"]],
        flowCaption: "Validation happens before the resolver writes to the database.",
        decisions: [
            ["Return page information with results", "Offset pagination keeps the implementation simple, and the TaskPage response includes both the tasks and page details."],
            ["Use machine-readable errors", "A missing task or list returns a typed GraphQL error with a NOT_FOUND code and a readable message."],
        ],
        verification: "Vitest tests cover partial updates, unknown task IDs, and pagination. The test setup applies the Prisma schema before the suite runs.",
        evidence: [["Implementation decisions and tests", "blob/main/README.md#decisions"], ["Local setup", "blob/main/README.md#setup"]],
        status: "The API runs locally with PostgreSQL. The README identifies broader resolver coverage and a DataLoader for task-list lookups as next steps.",
    },
};
