import axios from "axios";

// Base URL for the HoYoverse API
const BASE_URL = "https://api.ennead.cc/mihoyo";

// The games we want to test
const games = [
    "genshin",
    "starrail",
    "zenless"
] as const;

type Game = typeof games[number];

interface CalendarResponse {
    events?: unknown[];
    banners?: unknown[];
    challenges?: unknown[];
}

// Check whether a value is a JSON object
function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" &&
        value !== null &&
        !Array.isArray(value);
}

// Print a summary of an API response
function inspectResponse(data: unknown, game: Game): void {
    console.log(`\n========== ${game.toUpperCase()} ==========`);

    if (!isObject(data)) {
        console.log("Unexpected response format:", data);
        return;
    }

    // Display the top-level JSON keys
    console.log("JSON keys:", Object.keys(data));

    const calendar = data as CalendarResponse;

    // Inspect the three main categories
    const categories = [
        "events",
        "banners",
        "challenges"
    ] as const;

    for (const category of categories) {
        const items = calendar[category];

        if (!Array.isArray(items)) {
            console.log(`${category}: Not available`);
            continue;
        }

        console.log(`${category}: ${items.length} items`);

        // Print the structure of the first item
        if (items.length > 0) {
            console.log(`First ${category} item:`);
            console.log(
                JSON.stringify(items[0], null, 2)
            );
        }
    }
}

// Fetch calendar information for one game
async function fetchCalendar(game: Game): Promise<void> {
    const url = `${BASE_URL}/${game}/calendar`;

    try {
        console.log(`\nFetching: ${url}`);

        const response = await axios.get<unknown>(url, {
            timeout: 15000,
            headers: {
                Accept: "application/json"
            }
        });

        console.log("HTTP status:", response.status);

        inspectResponse(response.data, game);

    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(`Failed to fetch ${game}:`);

            if (error.response) {
                console.error("HTTP status:", error.response.status);
                console.error("Response:", error.response.data);
            } else {
                console.error("Error:", error.message);
            }
        } else {
            console.error("Unexpected error:", error);
        }
    }
}

// Test all three APIs
async function main(): Promise<void> {
    for (const game of games) {
        await fetchCalendar(game);
    }

    console.log("\nAPI testing completed!");
}

main();
