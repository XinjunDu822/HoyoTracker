export interface BaseCalendarItem {
    id: string;
    game: "genshin" | "starrail" | "zenless";
    name: string;
    startTime: number | null;
    endTime: number | null;
}

//Events on calendar
export interface CalendarEvent extends BaseCalendarItem {
    category: "event";
    description?: string;
    imageUrl?: string;
    currency?: number | null;
}

//Banners on calendar
export interface CalendarBanner extends BaseCalendarItem {
    category: "banner";
    // description?: string;
    imageUrl?: string;
    characters: BannerItem[];
    weapons: BannerItem[];
}

export interface BannerItem {
    id: string;
    name: string;
    imageUrl: string;
    element?: string;
    classification?: string;
    itemType: "character" | "weapon";
}

//Challenges on calendar
export interface CalendarChallenges extends BaseCalendarItem {
    category: "challenge";
    // description?: string;
    imageUrl?: string;
    currency?: number | null;
}