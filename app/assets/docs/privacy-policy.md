# NavAid privacy policy

Effective 27 December 2026

Finley Talian develops NavAid and handles support and privacy requests. NavAid lets you study Kenyan airports and practise flight planning without an account. You can search the bundled airport directory, plan a route and view the bundled Kenya map on your device. The current app has no advertising or analytics SDK.

## What stays on your device

When you save a plan or bookmark, NavAid stores its name, waypoints and coordinates in the app or browser profile. A saved plan can also include aircraft, speed, wind and terrain settings. Airport notes store the text, airport, date and the pilot name you enter. You can leave the name blank. NavAid stores these records locally. Depending on your device and settings, Android may include app data in system backups or transfer it to another device.

NavAid also stores downloaded airport and runway records, requested terrain elevations and optional lake detail for reuse. The simulated aircraft position comes from your planned route. The current app does not request your device’s GPS position.

## Maps and aviation data

NavAid opens with OpenStreetMap street tiles on Android, web, Windows, Linux and iOS. Turn on Offline Kenya map in Settings before opening the map to avoid online tile requests. Choosing satellite view sends the selected coordinates and zoom level to the external map provider. Updated Apple-device builds use Apple Maps. Other builds use Google Maps. The link excludes your saved route and notes. Opening or moving an online map requests tiles for the visible area and zoom level. Earlier Android test builds with in-app satellite imagery contact Esri for those tiles. These requests can reveal the area you are studying. Choose Layers → Offline Kenya map to use the bundled map. Downloading extra lake detail contacts GitHub for the Natural Earth data file.

On installed apps, NavAid keeps up to 2,048 recently viewed OpenStreetMap tiles in local storage to reduce repeat requests. The tile addresses and images can reveal areas you viewed. Expired tiles may remain for revalidation until replaced or cleared. In Settings under Map, select Clear street map cache to remove these stored tiles. This leaves your routes, notes and bundled map intact. Browsers manage their own cache. This feature does not store satellite imagery.

On Windows and Linux, NavAid checks a version file on GitHub Pages at startup or resume when a daily check is due. A failed check can retry after an hour. Turn off automatic checks or check manually in Settings under App updates. GitHub receives the request and your IP address. NavAid compares versions on your device and stores the result, check time and preference locally. The request excludes your installed version, routes, notes and location. Reviewing an update opens the NavAid website in your browser.

In builds with database updates enabled, NavAid checks the update host for a Kenya catalogue at startup or resume when a check is due. You can also check manually. Selecting Download requests a versioned Kenya package. The host receives the file request and your IP address. NavAid keeps the current and previous downloaded packages locally. Remove them in Settings under Aviation Database.

In a connected build, NavAid requests Kenyan aviation records through the configured gateway, which contacts OpenAIP. Runway refreshes download the OurAirports runway file from GitHub Pages and match it to airports on your device. Airport directory searches run locally.

## Weather, terrain and notices

The public web preview has no live METAR or TAF requests. In other builds, opening METAR & TAF requests the selected airport’s ICAO code from NOAA’s Aviation Weather Center. Opening a route briefing requests reports for supported departure and destination stations. Intermediate stations are requested when you open their reports. Native apps contact NOAA directly. The development web app sends the station code through its weather gateway. In that build, while a weather panel is open on the active web tab, NavAid automatically requests updated reports every five minutes. Station reports stay in memory. In installed apps, Load Kenya weather sends the Kenyan station codes from the directory to NOAA for six hours of observations and current forecasts. NavAid also requests SIGMETs and filters them on the device for the Nairobi flight information region. These requests exclude your route and GPS position. If enabled, automatic regional checks run every five minutes while Stations or Map is visible. Previous reports may remain in memory until you close the app. The public browser preview makes no regional requests.

In Weather, Load forecast sends the selected airport coordinates to Open-Meteo for six hourly surface estimates. In the route planner, choosing surface weather sends the planned departure coordinates to Open-Meteo. Choosing terrain elevation sends the coordinates of points that need a lookup. A series of terrain samples can reveal the shape of your planned route. You can enter wind and terrain values manually.

The NOTAM reader processes text you paste on your device and discards it when you close the reader. Opening a KCAA link takes you to an external website.

## What an online service receives

The service your device connects to receives your IP address and the requested resource. Depending on your platform it may also receive browser or app information. Providers may process requests outside Kenya. Each provider controls its own logs and retention. GitHub Pages hosts the public preview and receives your IP address and requests for app files. The browser may also request fonts from Google (fonts.gstatic.com), which receives your IP address and browser request information. The local test gateway is separate from the public preview. Before a public gateway launches, we will identify its operator, hosting locations and log retention period here.

## Sharing and removing data

Sharing airport information or exporting a PDF or GPX lets you choose a destination. An exported file may contain route names and coordinates. The destination app or recipient controls its copy. Opening an external link also brings that site's privacy practices into effect.

You can delete individual saved routes and bookmarks in the planner. Under My Airport Notes, use Edit note or Delete note for one entry, or Clear all notes for that airport. Deletion requires confirmation and cannot be undone. It leaves other airports, saved plans and bookmarks unchanged. To remove all local notes and caches together, clear NavAid’s app storage or the browser’s site data. This also removes saved plans and bookmarks. Manage exported files and shared copies separately.

In Settings, Send Feedback opens an email draft addressed to NavAid with the topic you select. You choose what to include and whether to send it. We ask for your permission before publishing any feedback as a testimonial.

## Privacy questions and rights

In Kenya you can ask how your personal data is used, request access, object to processing, or request correction or deletion of false or misleading personal data. Kenya’s Office of the Data Protection Commissioner explains these rights at www.odpc.go.ke. You can also lodge a complaint with that office.

For privacy questions or requests, email talianfinley@gmail.com. Include only the information needed to explain your request. If you email us, your email address and the contents of your message are available to the recipient and email provider. Finley Talian keeps support and privacy emails for six months after the request is resolved, then deletes them from the support mailbox. Check the dated policy in Settings when you update NavAid.
