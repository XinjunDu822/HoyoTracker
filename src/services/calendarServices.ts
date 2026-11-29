import { CalendarEvent } from "../types/calendar.js";
import { GenshinEvent } from "../types/api/genshin.js";
function normalizeGenshin(rawEvent: GenshinEvent, category: CalendarEvent["category"]): CalendarEvent {

    const primogemReward = rawEvent.special_reward.find(
        reward => reward.id === 201
    );
    return {
        id: String(rawEvent.id),
        game: "genshin",
        name: rawEvent.name,
        description: rawEvent.description,
        imageUrl: rawEvent.image_url,
        startTime: rawEvent.start_time,
        endTime: rawEvent.end_time,
        category: category,
        currency: primogemReward?.count ?? null
    };
}

